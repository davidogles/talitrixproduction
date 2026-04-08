import io
from PIL import Image
from odoo import models
from odoo.tools.pdf import OdooPdfFileReader, OdooPdfFileWriter

class IrActionsReport(models.Model):
    _inherit = 'ir.actions.report'

    def _render_qweb_pdf_prepare_streams(self, report_ref, data, res_ids=None):
        report = self._get_report(report_ref)

        if not res_ids or report.report_name != 'hr_expense.report_expense':
            return super()._render_qweb_pdf_prepare_streams(report_ref, data, res_ids)

        expenses = self.env['hr.expense'].browse(res_ids)
        output_pdf = OdooPdfFileWriter()
        streams_to_close = []

        html = self._render_qweb_html('hr_expense.report_expense_summary', res_ids, data=data)[0]
        bodies, _, header, footer, spec = self._prepare_html(html)
        summary_pdf_content = self._run_wkhtmltopdf(
            bodies,
            header=header,
            footer=footer,
            landscape=spec.get('landscape'),
            specific_paperformat_args=spec,
            set_viewport_size=spec.get('set_viewport_size'),
        )
        summary_stream = io.BytesIO(summary_pdf_content)
        output_pdf.append_pages_from_reader(OdooPdfFileReader(summary_stream, strict=False))
        streams_to_close.append(summary_stream)

        attachments_by_expense = {
            res_id: attachments
            for res_id, attachments in self.env['ir.attachment']._read_group(
                domain=[('res_id', 'in', expenses.ids), ('res_model', '=', 'hr.expense')],
                groupby=['res_id'],
                aggregates=['id:recordset'],
            )
        }

        for expense in expenses:
            attachments = attachments_by_expense.get(expense.id, self.env['ir.attachment'])

            for attachment in self._prepare_local_attachments(attachments):
                try:
                    if attachment.mimetype == 'application/pdf':
                        attachment_stream = io.BytesIO(attachment.raw)
                    elif attachment.mimetype.startswith('image/'):
                        img = Image.open(io.BytesIO(attachment.raw))
                        attachment_stream = io.BytesIO()
                        img.convert('RGB').save(attachment_stream, format='PDF')
                    else:
                        continue

                    attachment_stream.seek(0)
                    output_pdf.append_pages_from_reader(OdooPdfFileReader(attachment_stream, strict=False))
                    streams_to_close.append(attachment_stream)
                except Exception as e:
                    expense._message_log(body=self.env._(
                        "The attachment (%(attachment_name)s) has not been added to the report due to: '%(error)s'",
                        attachment_name=attachment.name,
                        error=e,
                    ))

        new_pdf_stream = io.BytesIO()
        output_pdf.write(new_pdf_stream)

        res = {expense_id: {'stream': None} for expense_id in res_ids}
        res[res_ids[0]]['stream'] = new_pdf_stream

        for stream in streams_to_close:
            stream.close()

        return res