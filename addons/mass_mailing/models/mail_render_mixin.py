# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.

from odoo import api, models


class MailRenderMixin(models.AbstractModel):
    _inherit = "mail.render.mixin"

    @api.model
    def _render_template_postprocess(self, model, rendered):
        # super will transform relative url to absolute
        rendered = super()._render_template_postprocess(model, rendered)

        # apply shortener after
        if self.env.context.get('post_convert_links'):
            for res_id, html in rendered.items():
                rendered[res_id] = self._shorten_links(
                    html,
                    self.env.context['post_convert_links'],
                    blacklist=['/unsubscribe_from_list', '/view', '/cards']
                )
        return rendered

    def _filter_urls_and_labels(self, link_nodes, urls_and_labels):
        """Return only the links in which link tracking is enabled"""

        tracked_link_nodes = []
        tracked_urls_and_labels = []
        for node, url_and_label in zip(link_nodes, urls_and_labels):
            prop = node.attrib if node is not None else None
            if prop and prop.get('data-no-tracking') and prop.get('data-no-tracking') == '1':
                continue
            tracked_link_nodes.append(node)
            tracked_urls_and_labels.append(url_and_label)

        return tracked_link_nodes, tracked_urls_and_labels
