# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.

from .test_project_base import TestProjectCommon

class TestTaskFollow(TestProjectCommon):

    def test_follow_on_create(self):
        # Tests that the user is follower of the task upon creation
        self.assertTrue(self.user_projectuser.partner_id in self.task_1.message_partner_ids)

    def test_follow_on_write(self):
        # Tests that the user is follower of the task upon writing new assignees
        self.task_2.user_ids += self.user_projectmanager
        self.assertTrue(self.user_projectmanager.partner_id in self.task_2.message_partner_ids)

    def test_follow_on_task_created_by_portal_user(self):
        self.project_goats.privacy_visibility = 'portal'
        self.user_portal.partner_id.commercial_partner_id = self.user_projectmanager.partner_id
        project = self.env['project.project'].create({
            'name': 'Test Project',
            'partner_id': self.user_projectmanager.partner_id.id
        })
        self.env['project.collaborator'].create({
            'project_id': project.id,
            'partner_id': self.user_portal.partner_id.id,
        })
        task = self.env['project.task'].with_user(self.user_portal).with_context(default_project_id=project.id).create({
            'name': 'New Task Created By Portal User'
        })
        self.assertTrue(project.partner_id in task.sudo().message_partner_ids)
        self.assertTrue(self.user_portal.partner_id in task.sudo().message_partner_ids)
