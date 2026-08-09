from django.contrib.admin.models import LogEntry
import logging

logger = logging.getLogger(__name__)

# Constants matching Django LogEntry action flags
ACTION_ADDITION = 1
ACTION_CHANGE = 2
ACTION_DELETION = 3

def log_administrative_action(user, object_id, object_repr, action_flag, change_message):
    """
    Logs administrative actions to a platform-wide audit log trail.
    
    Abstractions design:
    We utilize Django's LogEntry model as the initial data storage. Since all 
    auditing actions pass through this helper, evaluating custom models or routing 
    logs to secondary logging databases/APIs in the future only requires updating this file.
    """
    try:
        LogEntry.objects.log_action(
            user_id=user.id,
            content_type_id=None,
            object_id=str(object_id) if object_id else "",
            object_repr=str(object_repr)[:200],
            action_flag=action_flag,
            change_message=change_message
        )
    except Exception as e:
        # Gracefully catch logging errors to ensure primary transactions are not rolled back
        logger.error(f"Audit logging failed for user {user.email}: {str(e)}")
