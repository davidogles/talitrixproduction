import odoo
from odoo.addons.base.models.res_users import KEY_CRYPT_CONTEXT, INDEX_SIZE
from odoo.exceptions import AccessDenied
from odoo.http import Controller, route
from odoo.sql_db import db_connect
from odoo.tools import SQL


def _ensure_kpi_providers_loaded():
    """
    Load all modules from addons path providing a models.kpi_provider python module.

    Subsequent calls are ignored, considering that modules structure don't change during execution.
    Therefore we only explore the filesystem once by worker execution.
    """
    if not getattr(_ensure_kpi_providers_loaded, 'called', False):
        import glob  # noqa: PLC0415
        for path in odoo.addons.__path__:
            for python_module in glob.glob('*/models/kpi_provider.py', root_dir=path):
                module = python_module.partition('/')[0]
                if not hasattr(odoo.addons, module):
                    __import__(f'odoo.addons.{module}')
        _ensure_kpi_providers_loaded.called = True


def _get_kpi_providers():
    """
    Retrieve all the all the get_kpi_summary methods defined in a models.kpi_provider python module.

    Introspects existing odoo.addons structure to extract the list, which is a memory-only job.
    """
    # On a fresh worker, we might have Odoo modules that haven't been loaded by Python yet.
    # They would be loaded when the registry of a database using this module is loaded.
    # However, /kpi/summary will connect to databases without loading their registry to speed up things,
    # so we need to ensure that all the KPI providers are discoverable from odoo.addons.
    _ensure_kpi_providers_loaded()

    for module_name, module in vars(odoo.addons).items():
        if (
            not hasattr(module, 'models')
            or not hasattr(module.models, 'kpi_provider')
            or not hasattr(module.models.kpi_provider, 'get_kpi_summary')
        ):
            continue

        yield module_name, module.models.kpi_provider.get_kpi_summary


def _authenticate(cr, api_key):
    """
    Check that the provided API key exists on this database and is valid.
    Return the id of the corresponding user.
    """
    index = api_key[:INDEX_SIZE]
    cr.execute(SQL("""
        SELECT user_id, key
          FROM res_users_apikeys k
          JOIN res_users u ON u.id = k.user_id
         WHERE u.active
           AND k.index = %(index)s
           AND (   k.expiration_date IS NULL
                OR k.expiration_date >= NOW() AT TIME ZONE 'UTC')
    """, index=index))

    for user_id, hashed_key in cr.fetchall():
        if KEY_CRYPT_CONTEXT.verify(api_key, hashed_key):
            return user_id

    raise AccessDenied("The provided API key is invalid")  # pylint: disable=E8507 # no language as we have no user


def _db_kpi_summary(database, api_key):
    """
    Retrieve the KPI summary from a single database
    """
    with db_connect(database).cursor() as cr:
        uid = _authenticate(cr, api_key)
        result = []
        for module, get_kpi_summary in _get_kpi_providers():
            try:
                result.extend(get_kpi_summary(cr, uid))
            except Exception as e:  # noqa: BLE001
                return {'error': f"get_kpi_summary error in module {module!r}: {e}"}
        return result


class KpiController(Controller):
    @route('/kpi/summary', type='jsonrpc', auth='none', save_session=False)
    def kpi_summary(self, credentials):
        _ensure_kpi_providers_loaded()

        result = {}
        for database, api_key in credentials:
            try:
                result[database] = _db_kpi_summary(database, api_key)
            except Exception as e:  # noqa: BLE001
                result[database] = {'error': str(e)}
        return result
