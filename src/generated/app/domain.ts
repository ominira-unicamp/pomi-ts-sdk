import type { components } from './openapi.js'

export type Domain<T> = T extends null
    ? null
    : T extends ReadonlyArray<infer Item>
    ? ReadonlyArray<Domain<Item>>
    : T extends object
    ? { readonly [Key in keyof T]: Domain<T[Key]> }
    : T

export type DistributiveOmit<T, Key extends PropertyKey> = T extends unknown
    ? Omit<T, Key>
    : never

export type PaginationLinks = {
    self: string
    first: string
    last: string
    next: string | null
    previous: string | null
}

export type Page<T> = {
    data: ReadonlyArray<T>
    quantity: number
    total: number
    links: PaginationLinks
}

export type DomainComponentSchemaName = keyof components['schemas']
export type Component<Name extends DomainComponentSchemaName> = Domain<components['schemas'][Name]>

export type PageProfessorEvaluationSummariesTransport = components['schemas']['PageProfessorEvaluationSummaries']
export type PageProfessorEvaluationSummaries = Domain<PageProfessorEvaluationSummariesTransport>

export type ProfessorEvaluationSummaryTransport = components['schemas']['ProfessorEvaluationSummary']
export type ProfessorEvaluationSummary = Domain<ProfessorEvaluationSummaryTransport>

export type PageCourseEvaluationSummariesTransport = components['schemas']['PageCourseEvaluationSummaries']
export type PageCourseEvaluationSummaries = Domain<PageCourseEvaluationSummariesTransport>

export type CourseEvaluationSummaryTransport = components['schemas']['CourseEvaluationSummary']
export type CourseEvaluationSummary = Domain<CourseEvaluationSummaryTransport>

export type CourseProfessorEvaluationSummaryTransport = components['schemas']['CourseProfessorEvaluationSummary']
export type CourseProfessorEvaluationSummary = Domain<CourseProfessorEvaluationSummaryTransport>

export type ProfessorEvaluationEligibilityTransport = components['schemas']['ProfessorEvaluationEligibility']
export type ProfessorEvaluationEligibility = Domain<ProfessorEvaluationEligibilityTransport>

export type ProfessorEvaluationTransport = components['schemas']['ProfessorEvaluation']
export type ProfessorEvaluation = Domain<ProfessorEvaluationTransport>

export type PendingProfessorEvaluationTransport = components['schemas']['PendingProfessorEvaluation']
export type PendingProfessorEvaluation = Domain<PendingProfessorEvaluationTransport>

export type CurrentUserTransport = components['schemas']['CurrentUserEntity']
export type CurrentUser = Domain<CurrentUserTransport>

export type BotIdentityTransport = components['schemas']['BotIdentityEntity']
export type BotIdentity = Domain<BotIdentityTransport>

export type BotGrantTransport = components['schemas']['BotGrantEntity']
export type BotGrant = Domain<BotGrantTransport>

export type AuthIdentityTransport = components['schemas']['AuthIdentityEntity']
export type AuthIdentity = Domain<AuthIdentityTransport>

export type UserTransport = components['schemas']['UserEntity']
export type User = Domain<UserTransport>

export type UserPreferencesTransport = components['schemas']['UserPreferences']
export type UserPreferences = Domain<UserPreferencesTransport>

export type CurriculumTransport = components['schemas']['CurriculumEntity']
export type Curriculum = Domain<CurriculumTransport>

export type CurriculumSummaryTransport = components['schemas']['CurriculumSummaryEntity']
export type CurriculumSummary = Domain<CurriculumSummaryTransport>

export type PeriodPlanningTransport = components['schemas']['PeriodPlanningEntity']
export type PeriodPlanning = Domain<PeriodPlanningTransport>

export type PlanningGuideTransport = components['schemas']['PlanningGuide']
export type PlanningGuide = Domain<PlanningGuideTransport>

export type ProgramPlanningGuideDetailsTransport = components['schemas']['ProgramPlanningGuideDetails']
export type ProgramPlanningGuideDetails = Domain<ProgramPlanningGuideDetailsTransport>

export type PeriodPlanningClassTransport = components['schemas']['PeriodPlanningClass']
export type PeriodPlanningClass = Domain<PeriodPlanningClassTransport>

export type PeriodPlanningProfessorTransport = components['schemas']['PeriodPlanningProfessor']
export type PeriodPlanningProfessor = Domain<PeriodPlanningProfessorTransport>

export type PeriodPlanningScheduleTransport = components['schemas']['PeriodPlanningSchedule']
export type PeriodPlanningSchedule = Domain<PeriodPlanningScheduleTransport>

export type SharedPeriodPlanningPageTransport = components['schemas']['SharedPeriodPlanningPage']
export type SharedPeriodPlanningPage = Domain<SharedPeriodPlanningPageTransport>

export type SharedPeriodPlanningTransport = components['schemas']['SharedPeriodPlanning']
export type SharedPeriodPlanning = Domain<SharedPeriodPlanningTransport>

export type StudentCourseAttemptTransport = components['schemas']['StudentCourseAttempt']
export type StudentCourseAttempt = Domain<StudentCourseAttemptTransport>

export type CourseAttemptCourseTransport = components['schemas']['CourseAttemptCourse']
export type CourseAttemptCourse = Domain<CourseAttemptCourseTransport>

export type CourseAttemptStudyPeriodTransport = components['schemas']['CourseAttemptStudyPeriod']
export type CourseAttemptStudyPeriod = Domain<CourseAttemptStudyPeriodTransport>

export type CourseAttemptClassTransport = components['schemas']['CourseAttemptClass']
export type CourseAttemptClass = Domain<CourseAttemptClassTransport>

export type StudentHistoryImportSummaryTransport = components['schemas']['StudentHistoryImportSummary']
export type StudentHistoryImportSummary = Domain<StudentHistoryImportSummaryTransport>

export type StudentAbsenceTransport = components['schemas']['StudentAbsence']
export type StudentAbsence = Domain<StudentAbsenceTransport>

export type UserProfileTransport = components['schemas']['UserProfile']
export type UserProfile = Domain<UserProfileTransport>

export type StudentCurrentCourseTransport = components['schemas']['StudentCurrentCourse']
export type StudentCurrentCourse = Domain<StudentCurrentCourseTransport>

export type UserPeoplePageTransport = components['schemas']['UserPeoplePage']
export type UserPeoplePage = Domain<UserPeoplePageTransport>

export type UserPublicPersonTransport = components['schemas']['UserPublicPerson']
export type UserPublicPerson = Domain<UserPublicPersonTransport>

export type UserFriendshipTransport = components['schemas']['UserFriendship']
export type UserFriendship = Domain<UserFriendshipTransport>

export type FeedbackReportAcceptedTransport = components['schemas']['FeedbackReportAccepted']
export type FeedbackReportAccepted = Domain<FeedbackReportAcceptedTransport>

export type FeedbackReportTargetTransport = components['schemas']['FeedbackReportTarget']
export type FeedbackReportTarget = Domain<FeedbackReportTargetTransport>

export type GeneralFeedbackReportTargetTransport = components['schemas']['GeneralFeedbackReportTarget']
export type GeneralFeedbackReportTarget = Domain<GeneralFeedbackReportTargetTransport>

export type FeatureFeedbackReportTargetTransport = components['schemas']['FeatureFeedbackReportTarget']
export type FeatureFeedbackReportTarget = Domain<FeatureFeedbackReportTargetTransport>

export type FeedbackFeatureTargetDetailsTransport = components['schemas']['FeedbackFeatureTargetDetails']
export type FeedbackFeatureTargetDetails = Domain<FeedbackFeatureTargetDetailsTransport>

export type AcademicResourceFeedbackReportTargetTransport = components['schemas']['AcademicResourceFeedbackReportTarget']
export type AcademicResourceFeedbackReportTarget = Domain<AcademicResourceFeedbackReportTargetTransport>

export type FeedbackAcademicResourceTargetDetailsTransport = components['schemas']['FeedbackAcademicResourceTargetDetails']
export type FeedbackAcademicResourceTargetDetails = Domain<FeedbackAcademicResourceTargetDetailsTransport>

export type FeedbackReportTransport = components['schemas']['FeedbackReport']
export type FeedbackReport = Domain<FeedbackReportTransport>

export type FeedbackConversationSummaryTransport = components['schemas']['FeedbackConversationSummary']
export type FeedbackConversationSummary = Domain<FeedbackConversationSummaryTransport>

export type NullableFeedbackMessageTransport = components['schemas']['NullableFeedbackMessage']
export type NullableFeedbackMessage = Domain<NullableFeedbackMessageTransport>

export type FeedbackReportDetailTransport = components['schemas']['FeedbackReportDetail']
export type FeedbackReportDetail = Domain<FeedbackReportDetailTransport>

export type FeedbackMessageTransport = components['schemas']['FeedbackMessage']
export type FeedbackMessage = Domain<FeedbackMessageTransport>

export type GroupTransport = components['schemas']['Group']
export type Group = Domain<GroupTransport>

export type PublicGroupMembershipTransport = components['schemas']['PublicGroupMembership']
export type PublicGroupMembership = Domain<PublicGroupMembershipTransport>

export type OwnGroupMembershipTransport = components['schemas']['OwnGroupMembership']
export type OwnGroupMembership = Domain<OwnGroupMembershipTransport>

export type ManagedGroupMembershipTransport = components['schemas']['ManagedGroupMembership']
export type ManagedGroupMembership = Domain<ManagedGroupMembershipTransport>

export type GroupInvitationTransport = components['schemas']['GroupInvitation']
export type GroupInvitation = Domain<GroupInvitationTransport>

export type ManagedGroupInvitationTransport = components['schemas']['ManagedGroupInvitation']
export type ManagedGroupInvitation = Domain<ManagedGroupInvitationTransport>

export type GroupRoleTransport = components['schemas']['GroupRole']
export type GroupRole = Domain<GroupRoleTransport>

export type GroupEventTransport = components['schemas']['GroupEvent']
export type GroupEvent = Domain<GroupEventTransport>

export type ManagedGroupEventTransport = components['schemas']['ManagedGroupEvent']
export type ManagedGroupEvent = Domain<ManagedGroupEventTransport>

export type GroupPositionDefinitionTransport = components['schemas']['GroupPositionDefinition']
export type GroupPositionDefinition = Domain<GroupPositionDefinitionTransport>

export type GroupPositionOptionTransport = components['schemas']['GroupPositionOption']
export type GroupPositionOption = Domain<GroupPositionOptionTransport>

export type GroupPositionDetailTransport = components['schemas']['GroupPositionDetail']
export type GroupPositionDetail = Domain<GroupPositionDetailTransport>

export type GroupPositionChangesTransport = components['schemas']['GroupPositionChanges']
export type GroupPositionChanges = Domain<GroupPositionChangesTransport>

export type GroupInvitationLinkTransport = components['schemas']['GroupInvitationLink']
export type GroupInvitationLink = Domain<GroupInvitationLinkTransport>

export type GroupInvitationLinkPositionPolicyTransport = components['schemas']['GroupInvitationLinkPositionPolicy']
export type GroupInvitationLinkPositionPolicy = Domain<GroupInvitationLinkPositionPolicyTransport>

export type CreatedGroupInvitationLinkTransport = components['schemas']['CreatedGroupInvitationLink']
export type CreatedGroupInvitationLink = Domain<CreatedGroupInvitationLinkTransport>

export type PublicGroupInvitationLinkPreviewTransport = components['schemas']['PublicGroupInvitationLinkPreview']
export type PublicGroupInvitationLinkPreview = Domain<PublicGroupInvitationLinkPreviewTransport>

export type GroupInvitationLinkPreviewTransport = components['schemas']['GroupInvitationLinkPreview']
export type GroupInvitationLinkPreview = Domain<GroupInvitationLinkPreviewTransport>

export type GroupInvitationLinkAcceptanceTransport = components['schemas']['GroupInvitationLinkAcceptance']
export type GroupInvitationLinkAcceptance = Domain<GroupInvitationLinkAcceptanceTransport>

export type FollowedGroupTransport = components['schemas']['FollowedGroup']
export type FollowedGroup = Domain<FollowedGroupTransport>

export type PublicGroupFollowerCountTransport = components['schemas']['PublicGroupFollowerCount']
export type PublicGroupFollowerCount = Domain<PublicGroupFollowerCountTransport>

export type InterestedGroupEventTransport = components['schemas']['InterestedGroupEvent']
export type InterestedGroupEvent = Domain<InterestedGroupEventTransport>

export type PublicGroupEventInterestCountTransport = components['schemas']['PublicGroupEventInterestCount']
export type PublicGroupEventInterestCount = Domain<PublicGroupEventInterestCountTransport>

export type ExchangeNoticeSubscriptionTransport = components['schemas']['ExchangeNoticeSubscription']
export type ExchangeNoticeSubscription = Domain<ExchangeNoticeSubscriptionTransport>

export type CategoryTransport = components['schemas']['Category']
export type Category = Domain<CategoryTransport>

export type TagTransport = components['schemas']['Tag']
export type Tag = Domain<TagTransport>

export type TagRelatedCourseTransport = components['schemas']['TagRelatedCourse']
export type TagRelatedCourse = Domain<TagRelatedCourseTransport>

export type StudentTransport = components['schemas']['StudentEntity']
export type Student = Domain<StudentTransport>

export type UserInterestTransport = components['schemas']['UserInterest']
export type UserInterest = Domain<UserInterestTransport>



export const domainModelDefinitions = {
    "PageProfessorEvaluationSummaries": {
        "schema": "PageProfessorEvaluationSummaries",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "ProfessorEvaluationSummary": {
        "schema": "ProfessorEvaluationSummary",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "PageCourseEvaluationSummaries": {
        "schema": "PageCourseEvaluationSummaries",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "CourseEvaluationSummary": {
        "schema": "CourseEvaluationSummary",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "CourseProfessorEvaluationSummary": {
        "schema": "CourseProfessorEvaluationSummary",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "ProfessorEvaluationEligibility": {
        "schema": "ProfessorEvaluationEligibility",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "ProfessorEvaluation": {
        "schema": "ProfessorEvaluation",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "PendingProfessorEvaluation": {
        "schema": "PendingProfessorEvaluation",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "CurrentUser": {
        "schema": "CurrentUserEntity",
        "transportFields": [],
        "identityFields": [
            "principalId"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "BotIdentity": {
        "schema": "BotIdentityEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "BotGrant": {
        "schema": "BotGrantEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "AuthIdentity": {
        "schema": "AuthIdentityEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "User": {
        "schema": "UserEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "UserPreferences": {
        "schema": "UserPreferences",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "Curriculum": {
        "schema": "CurriculumEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "CurriculumSummary": {
        "schema": "CurriculumSummaryEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "PeriodPlanning": {
        "schema": "PeriodPlanningEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {
            "userId": {
                "resource": "users",
                "cardinality": "one"
            },
            "studyPeriodId": {
                "resource": "studyPeriods",
                "cardinality": "one"
            },
            "classes": {
                "resource": "classes",
                "cardinality": "many"
            }
        }
    },
    "PlanningGuide": {
        "schema": "PlanningGuide",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "ProgramPlanningGuideDetails": {
        "schema": "ProgramPlanningGuideDetails",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "PeriodPlanningClass": {
        "schema": "PeriodPlanningClass",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "PeriodPlanningProfessor": {
        "schema": "PeriodPlanningProfessor",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "PeriodPlanningSchedule": {
        "schema": "PeriodPlanningSchedule",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "SharedPeriodPlanningPage": {
        "schema": "SharedPeriodPlanningPage",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "SharedPeriodPlanning": {
        "schema": "SharedPeriodPlanning",
        "transportFields": [],
        "identityFields": [
            "shareId"
        ],
        "readOnlyFields": [],
        "relations": {
            "classes": {
                "resource": "classes",
                "cardinality": "many"
            }
        }
    },
    "StudentCourseAttempt": {
        "schema": "StudentCourseAttempt",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {
            "course": {
                "resource": "courses",
                "cardinality": "one"
            },
            "studyPeriod": {
                "resource": "studyPeriods",
                "cardinality": "one"
            },
            "class": {
                "resource": "classes",
                "cardinality": "one",
                "nullable": true
            }
        }
    },
    "CourseAttemptCourse": {
        "schema": "CourseAttemptCourse",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "CourseAttemptStudyPeriod": {
        "schema": "CourseAttemptStudyPeriod",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "CourseAttemptClass": {
        "schema": "CourseAttemptClass",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "StudentHistoryImportSummary": {
        "schema": "StudentHistoryImportSummary",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "StudentAbsence": {
        "schema": "StudentAbsence",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "UserProfile": {
        "schema": "UserProfile",
        "transportFields": [],
        "identityFields": [
            "publicId"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "StudentCurrentCourse": {
        "schema": "StudentCurrentCourse",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "UserPeoplePage": {
        "schema": "UserPeoplePage",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "UserPublicPerson": {
        "schema": "UserPublicPerson",
        "transportFields": [],
        "identityFields": [
            "publicId"
        ],
        "readOnlyFields": [],
        "relations": {
            "currentCourses": {
                "resource": "courses",
                "cardinality": "many"
            },
            "program": {
                "resource": "programs",
                "cardinality": "one",
                "nullable": true
            },
            "specialization": {
                "resource": "specializations",
                "cardinality": "one",
                "nullable": true
            }
        }
    },
    "UserFriendship": {
        "schema": "UserFriendship",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {
            "friend": {
                "resource": "studentSocial",
                "cardinality": "one"
            }
        }
    },
    "FeedbackReportAccepted": {
        "schema": "FeedbackReportAccepted",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeedbackReportTarget": {
        "schema": "FeedbackReportTarget",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "GeneralFeedbackReportTarget": {
        "schema": "GeneralFeedbackReportTarget",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeatureFeedbackReportTarget": {
        "schema": "FeatureFeedbackReportTarget",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeedbackFeatureTargetDetails": {
        "schema": "FeedbackFeatureTargetDetails",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "AcademicResourceFeedbackReportTarget": {
        "schema": "AcademicResourceFeedbackReportTarget",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeedbackAcademicResourceTargetDetails": {
        "schema": "FeedbackAcademicResourceTargetDetails",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeedbackReport": {
        "schema": "FeedbackReport",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeedbackConversationSummary": {
        "schema": "FeedbackConversationSummary",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "NullableFeedbackMessage": {
        "schema": "NullableFeedbackMessage",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeedbackReportDetail": {
        "schema": "FeedbackReportDetail",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "FeedbackMessage": {
        "schema": "FeedbackMessage",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "Group": {
        "schema": "Group",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "PublicGroupMembership": {
        "schema": "PublicGroupMembership",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "OwnGroupMembership": {
        "schema": "OwnGroupMembership",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "ManagedGroupMembership": {
        "schema": "ManagedGroupMembership",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupInvitation": {
        "schema": "GroupInvitation",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "ManagedGroupInvitation": {
        "schema": "ManagedGroupInvitation",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupRole": {
        "schema": "GroupRole",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupEvent": {
        "schema": "GroupEvent",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "ManagedGroupEvent": {
        "schema": "ManagedGroupEvent",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupPositionDefinition": {
        "schema": "GroupPositionDefinition",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupPositionOption": {
        "schema": "GroupPositionOption",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupPositionDetail": {
        "schema": "GroupPositionDetail",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupPositionChanges": {
        "schema": "GroupPositionChanges",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupInvitationLink": {
        "schema": "GroupInvitationLink",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupInvitationLinkPositionPolicy": {
        "schema": "GroupInvitationLinkPositionPolicy",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "CreatedGroupInvitationLink": {
        "schema": "CreatedGroupInvitationLink",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "PublicGroupInvitationLinkPreview": {
        "schema": "PublicGroupInvitationLinkPreview",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupInvitationLinkPreview": {
        "schema": "GroupInvitationLinkPreview",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "GroupInvitationLinkAcceptance": {
        "schema": "GroupInvitationLinkAcceptance",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "FollowedGroup": {
        "schema": "FollowedGroup",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "PublicGroupFollowerCount": {
        "schema": "PublicGroupFollowerCount",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "InterestedGroupEvent": {
        "schema": "InterestedGroupEvent",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "PublicGroupEventInterestCount": {
        "schema": "PublicGroupEventInterestCount",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "ExchangeNoticeSubscription": {
        "schema": "ExchangeNoticeSubscription",
        "transportFields": [],
        "identityFields": [],
        "readOnlyFields": [],
        "relations": {}
    },
    "Category": {
        "schema": "Category",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "Tag": {
        "schema": "Tag",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "TagRelatedCourse": {
        "schema": "TagRelatedCourse",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "Student": {
        "schema": "StudentEntity",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    },
    "UserInterest": {
        "schema": "UserInterest",
        "transportFields": [],
        "identityFields": [
            "id"
        ],
        "readOnlyFields": [],
        "relations": {}
    }
} as const
