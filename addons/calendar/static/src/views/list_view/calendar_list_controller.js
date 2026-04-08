/** @odoo-module **/

import { useService } from "@web/core/utils/hooks";
import { ListController } from "@web/views/list/list_controller";
import { useAskRecurrenceUpdatePolicy } from "@calendar/views/ask_recurrence_update_policy_hook";
import { user } from "@web/core/user";

export class CaledarListController extends ListController {
    setup() {
        super.setup();
        this.orm = useService("orm");
        this.askRecurrenceUpdatePolicy = useAskRecurrenceUpdatePolicy();
    }

    get modelOptions() {
        return {
            ...super.modelOptions,
            lazy: false,
        };
    }

    /**
     * Deletes selected records with handling for recurring events.
     */
    async onDeleteSelectedRecords() {
        const selectedRecords = this.model.root.selection;
        const userAttendeesDetails = await this.orm.call("res.partner", "get_attendee_detail", [
            user.partnerId,
            selectedRecords.map((record) => record.resId),
        ]);
        if (selectedRecords.length == 1 && user.userId === selectedRecords[0].data.user_id.id) {
            const record = selectedRecords[0];
            const partnerIds = record.data.partner_ids.resIds;
            const userAttendeeId = userAttendeesDetails[0].attendee_id;
            if (!record.data.recurrency && partnerIds.length === 1 && partnerIds[0] === user.partnerId) {
                super.onDeleteSelectedRecords(...arguments);
            } else {
                await this.orm.call("calendar.event", "action_unlink", [
                    record.resIds,
                    userAttendeeId,
                ])
                .then((action) => {
                    if (action && action.context) {
                        this.actionService.doAction(action);
                    } else {
                        location.reload();
                    }
                });
            }
        } else {
            const declinedAttendeeIds = [];
            const deletedEventIds = [];
            for (const userAttendeeDetails of userAttendeesDetails) {
                if (userAttendeeDetails.is_organizer) {
                    deletedEventIds.push(userAttendeeDetails.event_id);
                } else {
                    declinedAttendeeIds.push(userAttendeeDetails.attendee_id);
                }
            }
            if (declinedAttendeeIds){
                await this.orm.call("calendar.attendee", "do_decline", [declinedAttendeeIds]);
            }
            if (deletedEventIds){
                await this.orm.call("calendar.event", "action_unlink", [deletedEventIds])
                .then((action) => {
                    if (action) {
                        this.actionService.doAction(action);
                    } else {
                        location.reload();
                    }
                });
            }
        }
    }
}
