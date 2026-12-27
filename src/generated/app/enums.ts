export const currentUserEntityKindValues = ["HUMAN", "SERVICE"] as const
export type CurrentUserEntityKind = (typeof currentUserEntityKindValues)[number]

export const userCapabilityValues = ["USER_PROFILE_READ", "USER_PROFILE_WRITE", "USER_HISTORY_READ", "USER_HISTORY_WRITE", "USER_PLANNING_READ", "USER_PLANNING_WRITE", "USER_SOCIAL_READ", "USER_SOCIAL_WRITE", "USER_FEEDBACK_READ", "USER_FEEDBACK_WRITE"] as const
export type UserCapability = (typeof userCapabilityValues)[number]

export const authIdentityStatusValues = ["ACTIVE", "DISABLED"] as const
export type AuthIdentityStatus = (typeof authIdentityStatusValues)[number]

export const yearPeriodValues = ["SUMMER", "FIRST_SEMESTER", "WINTER", "SECOND_SEMESTER"] as const
export type YearPeriod = (typeof yearPeriodValues)[number]

export const planningVisibilityValues = ["PRIVATE", "FRIENDS", "PUBLIC"] as const
export type PlanningVisibility = (typeof planningVisibilityValues)[number]

export const planningGuideModeValues = ["NONE", "PROGRAM", "CUSTOM_CURRICULUM"] as const
export type PlanningGuideMode = (typeof planningGuideModeValues)[number]

export const dayOfWeekValues = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"] as const
export type DayOfWeek = (typeof dayOfWeekValues)[number]

export const planningGuideInputModeValues = ["NONE", "PROGRAM", "CUSTOM_CURRICULUM"] as const
export type PlanningGuideInputMode = (typeof planningGuideInputModeValues)[number]

export const planningGuidePatchModeValues = ["NONE", "PROGRAM", "CUSTOM_CURRICULUM"] as const
export type PlanningGuidePatchMode = (typeof planningGuidePatchModeValues)[number]

export const sharedPlanningVisibilityValues = ["FRIENDS", "PUBLIC"] as const
export type SharedPlanningVisibility = (typeof sharedPlanningVisibilityValues)[number]

export const courseEvaluationModeValues = ["GRADE_AND_ATTENDANCE", "ATTENDANCE", "CONCEPT"] as const
export type CourseEvaluationMode = (typeof courseEvaluationModeValues)[number]

export const studentCourseAttemptStatusValues = ["ENROLLED", "DROPPED", "APPROVED", "FAILED_BY_GRADE", "APPROVED_BY_ATTENDANCE", "APPROVED_BY_PROFICIENCY", "FAILED_BY_ATTENDANCE", "SUFFICIENT", "INSUFFICIENT"] as const
export type StudentCourseAttemptStatus = (typeof studentCourseAttemptStatusValues)[number]

export const academicOccurrenceOriginValues = ["UNKNOWN", "REGULAR", "PROFICIENCY", "CREDIT_TRANSFER"] as const
export type AcademicOccurrenceOrigin = (typeof academicOccurrenceOriginValues)[number]

export const studentHistoryImportBodySemestersArrayCoursesArrayOriginValues = ["UNKNOWN", "REGULAR", "PROFICIENCY", "CREDIT_TRANSFER"] as const
export type StudentHistoryImportBodySemestersArrayCoursesArrayOrigin = (typeof studentHistoryImportBodySemestersArrayCoursesArrayOriginValues)[number]

export const historyCourseStatusValues = ["ENROLLED", "APPROVED", "APPROVED_BY_ATTENDANCE", "APPROVED_BY_PROFICIENCY", "DROPPED", "FAILED_BY_ATTENDANCE", "SUFFICIENT", "INSUFFICIENT", "FAILED_BY_GRADE"] as const
export type HistoryCourseStatus = (typeof historyCourseStatusValues)[number]

export const studentProfileVisibilityValues = ["PRIVATE", "FRIENDS", "PUBLIC"] as const
export type StudentProfileVisibility = (typeof studentProfileVisibilityValues)[number]

export const userFriendshipStatusValues = ["PENDING", "ACCEPTED"] as const
export type UserFriendshipStatus = (typeof userFriendshipStatusValues)[number]

export const userFriendshipDirectionValues = ["INCOMING", "OUTGOING", "NONE"] as const
export type UserFriendshipDirection = (typeof userFriendshipDirectionValues)[number]

export const feedbackKindValues = ["BUG", "SUGGESTION", "DATA_ISSUE"] as const
export type FeedbackKind = (typeof feedbackKindValues)[number]

export const feedbackFeatureKeyValues = ["home", "curriculum-planner", "semester-planner", "course-situation", "agenda", "social", "academic-data", "courses", "disciplines", "profile", "groups", "events", "tags", "exchange", "feedback"] as const
export type FeedbackFeatureKey = (typeof feedbackFeatureKeyValues)[number]

export const feedbackAcademicResourceTypeValues = ["COURSE", "CATALOG_COURSE", "CATALOG_PROGRAM", "CURRICULUM_SUGGESTION", "CLASS", "CLASS_SCHEDULE", "STUDY_PERIOD", "DAILY_MENU", "CALENDAR_EVENT"] as const
export type FeedbackAcademicResourceType = (typeof feedbackAcademicResourceTypeValues)[number]

export const feedbackStatusValues = ["OPEN", "IN_PROGRESS", "CLOSED"] as const
export type FeedbackStatus = (typeof feedbackStatusValues)[number]

export const feedbackConversationSummaryPendingActionValues = ["REPLY", "CONFIRM", null] as const
export type FeedbackConversationSummaryPendingAction = (typeof feedbackConversationSummaryPendingActionValues)[number]

export const nullableFeedbackMessageAuthorValues = ["USER", "TEAM"] as const
export type NullableFeedbackMessageAuthor = (typeof nullableFeedbackMessageAuthorValues)[number]

export const nullableFeedbackMessageRequestedActionValues = ["REPLY", "CONFIRM", null] as const
export type NullableFeedbackMessageRequestedAction = (typeof nullableFeedbackMessageRequestedActionValues)[number]

export const nullableFeedbackMessageEmailStatusValues = ["PENDING", "SENT", "FAILED", "NO_RECIPIENT", null] as const
export type NullableFeedbackMessageEmailStatus = (typeof nullableFeedbackMessageEmailStatusValues)[number]

export const feedbackMessageAuthorValues = ["USER", "TEAM"] as const
export type FeedbackMessageAuthor = (typeof feedbackMessageAuthorValues)[number]

export const feedbackMessageRequestedActionValues = ["REPLY", "CONFIRM", null] as const
export type FeedbackMessageRequestedAction = (typeof feedbackMessageRequestedActionValues)[number]

export const feedbackMessageEmailStatusValues = ["PENDING", "SENT", "FAILED", "NO_RECIPIENT", null] as const
export type FeedbackMessageEmailStatus = (typeof feedbackMessageEmailStatusValues)[number]

export const groupStatusValues = ["ACTIVE", "ARCHIVED"] as const
export type GroupStatus = (typeof groupStatusValues)[number]

export const ownGroupMembershipPermissionsArrayValues = ["GROUP_EDIT", "GROUP_TAG_MANAGE", "MEMBER_MANAGE", "ROLE_MANAGE", "EVENT_CREATE", "EVENT_EDIT", "EVENT_PUBLISH"] as const
export type OwnGroupMembershipPermissionsArray = (typeof ownGroupMembershipPermissionsArrayValues)[number]

export const managedGroupMembershipPermissionsArrayValues = ["GROUP_EDIT", "GROUP_TAG_MANAGE", "MEMBER_MANAGE", "ROLE_MANAGE", "EVENT_CREATE", "EVENT_EDIT", "EVENT_PUBLISH"] as const
export type ManagedGroupMembershipPermissionsArray = (typeof managedGroupMembershipPermissionsArrayValues)[number]

export const groupInvitationStatusValues = ["PENDING", "ACCEPTED", "DECLINED", "CANCELLED", "EXPIRED"] as const
export type GroupInvitationStatus = (typeof groupInvitationStatusValues)[number]

export const managedGroupInvitationStatusValues = ["PENDING", "ACCEPTED", "DECLINED", "CANCELLED", "EXPIRED"] as const
export type ManagedGroupInvitationStatus = (typeof managedGroupInvitationStatusValues)[number]

export const managedGroupEventStatusValues = ["DRAFT", "PUBLISHED", "CANCELLED"] as const
export type ManagedGroupEventStatus = (typeof managedGroupEventStatusValues)[number]

export const groupInvitationLinkAvailabilityValues = ["ACTIVE", "REVOKED", "EXPIRED", "EXHAUSTED", "CREATOR_UNAVAILABLE", "POSITION_UNAVAILABLE", "ROLE_UNAVAILABLE", "GROUP_UNAVAILABLE"] as const
export type GroupInvitationLinkAvailability = (typeof groupInvitationLinkAvailabilityValues)[number]

export const groupInvitationLinkAdministrativeRolesArrayPermissionsArrayValues = ["GROUP_EDIT", "GROUP_TAG_MANAGE", "MEMBER_MANAGE", "ROLE_MANAGE", "EVENT_CREATE", "EVENT_EDIT", "EVENT_PUBLISH"] as const
export type GroupInvitationLinkAdministrativeRolesArrayPermissionsArray = (typeof groupInvitationLinkAdministrativeRolesArrayPermissionsArrayValues)[number]

export const groupInvitationLinkConflictProblemCodeValues = ["LINK_UNAVAILABLE", "LINK_ALREADY_USED", "TERMS_CHANGED", "CONCURRENT_CHANGE", "POSITION_REQUIRED", "POSITION_NOT_ALLOWED"] as const
export type GroupInvitationLinkConflictProblemCode = (typeof groupInvitationLinkConflictProblemCodeValues)[number]

export const groupInvitationLinkPreviewAllOfAdministrativeRolesArrayPermissionsArrayValues = ["GROUP_EDIT", "GROUP_TAG_MANAGE", "MEMBER_MANAGE", "ROLE_MANAGE", "EVENT_CREATE", "EVENT_EDIT", "EVENT_PUBLISH"] as const
export type GroupInvitationLinkPreviewAllOfAdministrativeRolesArrayPermissionsArray = (typeof groupInvitationLinkPreviewAllOfAdministrativeRolesArrayPermissionsArrayValues)[number]

export const groupInvitationLinkAcceptanceOutcomeValues = ["joined", "already_member", "already_redeemed"] as const
export type GroupInvitationLinkAcceptanceOutcome = (typeof groupInvitationLinkAcceptanceOutcomeValues)[number]

export const followedGroupAvailabilityValues = ["available", "unavailable"] as const
export type FollowedGroupAvailability = (typeof followedGroupAvailabilityValues)[number]

export const interestedGroupEventAvailabilityValues = ["published", "cancelled", "unavailable"] as const
export type InterestedGroupEventAvailability = (typeof interestedGroupEventAvailabilityValues)[number]

export const interestedGroupEventEventStatusValues = ["PUBLISHED", "CANCELLED"] as const
export type InterestedGroupEventEventStatus = (typeof interestedGroupEventEventStatusValues)[number]

export const enumValueNames = {
    "CurrentUserEntity.kind": "currentUserEntityKindValues",
    "UserCapability": "userCapabilityValues",
    "AuthIdentityStatus": "authIdentityStatusValues",
    "YearPeriod": "yearPeriodValues",
    "PlanningVisibility": "planningVisibilityValues",
    "PlanningGuide.mode": "planningGuideModeValues",
    "DayOfWeek": "dayOfWeekValues",
    "PlanningGuideInput.mode": "planningGuideInputModeValues",
    "PlanningGuidePatch.mode": "planningGuidePatchModeValues",
    "SharedPlanningVisibility": "sharedPlanningVisibilityValues",
    "CourseEvaluationMode": "courseEvaluationModeValues",
    "StudentCourseAttemptStatus": "studentCourseAttemptStatusValues",
    "AcademicOccurrenceOrigin": "academicOccurrenceOriginValues",
    "StudentHistoryImportBody.semesters[].courses[].origin": "studentHistoryImportBodySemestersArrayCoursesArrayOriginValues",
    "HistoryCourseStatus": "historyCourseStatusValues",
    "StudentProfileVisibility": "studentProfileVisibilityValues",
    "UserFriendshipStatus": "userFriendshipStatusValues",
    "UserFriendshipDirection": "userFriendshipDirectionValues",
    "FeedbackKind": "feedbackKindValues",
    "FeedbackFeatureKey": "feedbackFeatureKeyValues",
    "FeedbackAcademicResourceType": "feedbackAcademicResourceTypeValues",
    "FeedbackStatus": "feedbackStatusValues",
    "FeedbackConversationSummary.pendingAction": "feedbackConversationSummaryPendingActionValues",
    "NullableFeedbackMessage.author": "nullableFeedbackMessageAuthorValues",
    "NullableFeedbackMessage.requestedAction": "nullableFeedbackMessageRequestedActionValues",
    "NullableFeedbackMessage.emailStatus": "nullableFeedbackMessageEmailStatusValues",
    "FeedbackMessage.author": "feedbackMessageAuthorValues",
    "FeedbackMessage.requestedAction": "feedbackMessageRequestedActionValues",
    "FeedbackMessage.emailStatus": "feedbackMessageEmailStatusValues",
    "Group.status": "groupStatusValues",
    "OwnGroupMembership.permissions[]": "ownGroupMembershipPermissionsArrayValues",
    "ManagedGroupMembership.permissions[]": "managedGroupMembershipPermissionsArrayValues",
    "GroupInvitation.status": "groupInvitationStatusValues",
    "ManagedGroupInvitation.status": "managedGroupInvitationStatusValues",
    "ManagedGroupEvent.status": "managedGroupEventStatusValues",
    "GroupInvitationLink.availability": "groupInvitationLinkAvailabilityValues",
    "GroupInvitationLink.administrativeRoles[].permissions[]": "groupInvitationLinkAdministrativeRolesArrayPermissionsArrayValues",
    "GroupInvitationLinkConflictProblem.code": "groupInvitationLinkConflictProblemCodeValues",
    "GroupInvitationLinkPreview.allOf.administrativeRoles[].permissions[]": "groupInvitationLinkPreviewAllOfAdministrativeRolesArrayPermissionsArrayValues",
    "GroupInvitationLinkAcceptance.outcome": "groupInvitationLinkAcceptanceOutcomeValues",
    "FollowedGroup.availability": "followedGroupAvailabilityValues",
    "InterestedGroupEvent.availability": "interestedGroupEventAvailabilityValues",
    "InterestedGroupEvent.event.status": "interestedGroupEventEventStatusValues"
} as const
