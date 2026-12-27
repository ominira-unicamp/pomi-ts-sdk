import type { components } from './openapi.js'

export const problemCatalog = {
    "urn:pomi:problem:invalid-request": {
        "schemaName": "InvalidRequestProblem",
        "type": "urn:pomi:problem:invalid-request",
        "status": 400,
        "title": "Dados da requisição inválidos",
        "hasFields": true
    },
    "urn:pomi:problem:unauthenticated": {
        "schemaName": "UnauthenticatedProblem",
        "type": "urn:pomi:problem:unauthenticated",
        "status": 401,
        "title": "Autenticação necessária",
        "hasFields": false
    },
    "urn:pomi:problem:forbidden": {
        "schemaName": "ForbiddenProblem",
        "type": "urn:pomi:problem:forbidden",
        "status": 403,
        "title": "Acesso não permitido",
        "hasFields": false
    },
    "urn:pomi:problem:resource-not-found": {
        "schemaName": "ResourceNotFoundProblem",
        "type": "urn:pomi:problem:resource-not-found",
        "status": 404,
        "title": "Recurso não encontrado",
        "hasFields": false
    },
    "urn:pomi:problem:internal-server-error": {
        "schemaName": "InternalServerErrorProblem",
        "type": "urn:pomi:problem:internal-server-error",
        "status": 500,
        "title": "Não foi possível concluir a ação",
        "hasFields": false
    },
    "urn:pomi:problem:inconsistent-resource-state": {
        "schemaName": "InconsistentResourceStateProblem",
        "type": "urn:pomi:problem:inconsistent-resource-state",
        "status": 500,
        "title": "Estado interno do recurso inconsistente",
        "hasFields": false
    },
    "urn:pomi:problem:service-unavailable": {
        "schemaName": "ServiceUnavailableProblem",
        "type": "urn:pomi:problem:service-unavailable",
        "status": 503,
        "title": "Serviço indisponível",
        "hasFields": false
    },
    "urn:pomi:problem:reference-not-found": {
        "schemaName": "ReferenceNotFoundProblem",
        "type": "urn:pomi:problem:reference-not-found",
        "status": 422,
        "title": "Referência não encontrada",
        "hasFields": true
    },
    "urn:pomi:problem:invalid-professor-evaluation": {
        "schemaName": "InvalidProfessorEvaluationProblem",
        "type": "urn:pomi:problem:invalid-professor-evaluation",
        "status": 422,
        "title": "Avaliação de professor inválida",
        "hasFields": true
    },
    "urn:pomi:problem:admin-identity-managed-by-cli": {
        "schemaName": "AdminIdentityManagedByCliProblem",
        "type": "urn:pomi:problem:admin-identity-managed-by-cli",
        "status": 403,
        "title": "Identidade administrada pela linha de comando",
        "hasFields": false
    },
    "urn:pomi:problem:invalid-curriculum": {
        "schemaName": "InvalidCurriculumProblem",
        "type": "urn:pomi:problem:invalid-curriculum",
        "status": 422,
        "title": "Planejamento curricular inválido",
        "hasFields": true
    },
    "urn:pomi:problem:invalid-period-plan": {
        "schemaName": "InvalidPeriodPlanProblem",
        "type": "urn:pomi:problem:invalid-period-plan",
        "status": 422,
        "title": "Planejamento de semestre inválido",
        "hasFields": true
    },
    "urn:pomi:problem:unique-constraint-conflict": {
        "schemaName": "UniqueConstraintConflictProblem",
        "type": "urn:pomi:problem:unique-constraint-conflict",
        "status": 409,
        "title": "Informação já utilizada",
        "hasFields": true
    },
    "urn:pomi:problem:invalid-student-course-attempt": {
        "schemaName": "InvalidStudentCourseAttemptProblem",
        "type": "urn:pomi:problem:invalid-student-course-attempt",
        "status": 422,
        "title": "Tentativa de disciplina inválida",
        "hasFields": true
    },
    "urn:pomi:problem:invalid-student-history-import": {
        "schemaName": "InvalidStudentHistoryImportProblem",
        "type": "urn:pomi:problem:invalid-student-history-import",
        "status": 422,
        "title": "Importação de histórico escolar inválida",
        "hasFields": true
    },
    "urn:pomi:problem:invalid-student-absence": {
        "schemaName": "InvalidStudentAbsenceProblem",
        "type": "urn:pomi:problem:invalid-student-absence",
        "status": 422,
        "title": "Falta inválida",
        "hasFields": true
    },
    "urn:pomi:problem:invalid-feedback-report": {
        "schemaName": "InvalidFeedbackReportProblem",
        "type": "urn:pomi:problem:invalid-feedback-report",
        "status": 422,
        "title": "Feedback inválido",
        "hasFields": true
    },
    "urn:pomi:problem:feedback-rate-limit": {
        "schemaName": "FeedbackRateLimitProblem",
        "type": "urn:pomi:problem:feedback-rate-limit",
        "status": 429,
        "title": "Muitos envios de feedback",
        "hasFields": false
    },
    "urn:pomi:problem:conflict": {
        "schemaName": "ConflictProblem",
        "type": "urn:pomi:problem:conflict",
        "status": 409,
        "title": "Conflito ao concluir a ação",
        "hasFields": false
    },
    "urn:pomi:problem:payload-too-large": {
        "schemaName": "PayloadTooLargeProblem",
        "type": "urn:pomi:problem:payload-too-large",
        "status": 413,
        "title": "Corpo da requisição muito grande",
        "hasFields": false
    },
    "urn:pomi:problem:unprocessable-entity": {
        "schemaName": "UnprocessableEntityProblem",
        "type": "urn:pomi:problem:unprocessable-entity",
        "status": 422,
        "title": "Não foi possível concluir a ação",
        "hasFields": true
    },
    "urn:pomi:problem:media-upload-rate-limit": {
        "schemaName": "MediaUploadRateLimitProblem",
        "type": "urn:pomi:problem:media-upload-rate-limit",
        "status": 429,
        "title": "Muitos uploads de imagem",
        "hasFields": false
    },
    "urn:pomi:problem:group-invitation-link-conflict": {
        "schemaName": "GroupInvitationLinkConflictProblem",
        "type": "urn:pomi:problem:group-invitation-link-conflict",
        "status": 409,
        "title": "Não foi possível concluir o ingresso",
        "hasFields": false
    },
    "urn:pomi:problem:invalid-student-profile": {
        "schemaName": "InvalidStudentProfileProblem",
        "type": "urn:pomi:problem:invalid-student-profile",
        "status": 422,
        "title": "Perfil de aluno inválido",
        "hasFields": true
    }
} as const

export const operationProblemTypes = {
    "acceptGroupInvitation": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "acceptGroupInvitationLink": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:group-invitation-link-conflict"
    ],
    "acceptUserFriendship": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict"
    ],
    "addCourseTag": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found"
    ],
    "archiveGroup": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "cancelGroupEvent": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "completeWelcome": [
        "urn:pomi:problem:invalid-request"
    ],
    "confirmUserFeedbackMessage": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "createAuthIdentity": [
        "urn:pomi:problem:invalid-request"
    ],
    "createCategory": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unique-constraint-conflict"
    ],
    "createCurriculums": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-curriculum"
    ],
    "createFeedbackMessage": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "createFeedbackReport": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "createGroup": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found"
    ],
    "createGroupEvent": [
        "urn:pomi:problem:invalid-request"
    ],
    "createGroupInvitation": [
        "urn:pomi:problem:invalid-request"
    ],
    "createGroupInvitationLink": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "createGroupPositionDefinition": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "createGroupRole": [
        "urn:pomi:problem:invalid-request"
    ],
    "createPeriodPlans": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-period-plan"
    ],
    "createStudentAbsences": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-student-absence"
    ],
    "createStudentCourseAttempts": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unique-constraint-conflict",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-student-course-attempt"
    ],
    "createStudentHistory": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-student-history-import"
    ],
    "createStudents": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unique-constraint-conflict",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-student-profile"
    ],
    "createTag": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unique-constraint-conflict",
        "urn:pomi:problem:reference-not-found"
    ],
    "createUserFeedbackMessage": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "createUserFeedbackReport": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-feedback-report"
    ],
    "createUserFriendship": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict"
    ],
    "declineGroupInvitation": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deleteCategory": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict"
    ],
    "deleteCurriculums": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deleteGroupAvatar": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unauthenticated",
        "urn:pomi:problem:forbidden",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "deleteGroupRole": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deletePeriodPlans": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deleteStudentAbsences": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deleteStudentCourseAttempts": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deleteStudents": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deleteTag": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict"
    ],
    "deleteUserAvatar": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unauthenticated",
        "urn:pomi:problem:forbidden",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "deleteUserFriendship": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "deleteUserInterest": [
        "urn:pomi:problem:invalid-request"
    ],
    "followGroup": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "getCategory": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getCourseProfessorEvaluationSummary": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getCurrentUser": [
        "urn:pomi:problem:invalid-request"
    ],
    "getCurriculums": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getExchangeNoticeSubscription": [
        "urn:pomi:problem:invalid-request"
    ],
    "getFeedbackReport": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "getGroup": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getGroupEvent": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getImageVariant": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unauthenticated",
        "urn:pomi:problem:forbidden",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:service-unavailable"
    ],
    "getPeriodPlans": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getProfessorEvaluation": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-professor-evaluation"
    ],
    "getPublicGroupEventInterestCounts": [
        "urn:pomi:problem:invalid-request"
    ],
    "getPublicGroupFollowerCounts": [
        "urn:pomi:problem:invalid-request"
    ],
    "getPublicGroupMembership": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getPublicSharedPeriodPlan": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getStudentCourseAttempts": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getStudents": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getTag": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getUser": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getUserEventInterestStates": [
        "urn:pomi:problem:invalid-request"
    ],
    "getUserFeedbackReport": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "getUserGroupFollowStates": [
        "urn:pomi:problem:invalid-request"
    ],
    "getUserGroupMembership": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getUserPerson": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getUserPreferences": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getUserProfile": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "getUserSharedPeriodPlan": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listAuthIdentities": [
        "urn:pomi:problem:invalid-request"
    ],
    "listBotGrants": [
        "urn:pomi:problem:invalid-request"
    ],
    "listBots": [
        "urn:pomi:problem:invalid-request"
    ],
    "listCategories": [
        "urn:pomi:problem:invalid-request"
    ],
    "listCourseEvaluationSummaries": [
        "urn:pomi:problem:invalid-request"
    ],
    "listCourseTags": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listCurriculums": [
        "urn:pomi:problem:invalid-request"
    ],
    "listFeedbackMessages": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "listFeedbackReports": [
        "urn:pomi:problem:invalid-request"
    ],
    "listGroupEvents": [
        "urn:pomi:problem:invalid-request"
    ],
    "listGroupInvitationLinks": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listGroupInvitations": [
        "urn:pomi:problem:invalid-request"
    ],
    "listGroupPositionDefinitions": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listGroupPositionOptions": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listGroupRoles": [
        "urn:pomi:problem:invalid-request"
    ],
    "listGroups": [
        "urn:pomi:problem:invalid-request"
    ],
    "listManagedGroupEvents": [
        "urn:pomi:problem:invalid-request"
    ],
    "listManagedGroupInvitations": [
        "urn:pomi:problem:invalid-request"
    ],
    "listManagedGroupMemberships": [
        "urn:pomi:problem:invalid-request"
    ],
    "listManagedGroupPositions": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listPendingProfessorEvaluations": [
        "urn:pomi:problem:invalid-request"
    ],
    "listPeriodPlans": [
        "urn:pomi:problem:invalid-request"
    ],
    "listProfessorEvaluationSummaries": [
        "urn:pomi:problem:invalid-request"
    ],
    "listPublicGroupMemberships": [
        "urn:pomi:problem:invalid-request"
    ],
    "listPublicSharedPeriodPlans": [
        "urn:pomi:problem:invalid-request"
    ],
    "listStudentCourseAttempts": [
        "urn:pomi:problem:invalid-request"
    ],
    "listStudents": [
        "urn:pomi:problem:invalid-request"
    ],
    "listTagCourses": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listTags": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserAbsences": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listUserEventInterests": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserFeedbackMessages": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "listUserFeedbackReports": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserFriendships": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserGroupFollows": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserGroupMemberships": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserGroupPositions": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "listUserInterests": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserPeople": [
        "urn:pomi:problem:invalid-request"
    ],
    "listUserSharedPeriodPlans": [
        "urn:pomi:problem:invalid-request"
    ],
    "markEventInterest": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "markFeedbackRead": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "markUserFeedbackRead": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:invalid-feedback-report",
        "urn:pomi:problem:feedback-rate-limit"
    ],
    "previewGroupInvitationLink": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:group-invitation-link-conflict"
    ],
    "previewPublicGroupInvitationLink": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:group-invitation-link-conflict"
    ],
    "publishGroupEvent": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "putGroupAvatar": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unauthenticated",
        "urn:pomi:problem:forbidden",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict",
        "urn:pomi:problem:payload-too-large",
        "urn:pomi:problem:unprocessable-entity",
        "urn:pomi:problem:media-upload-rate-limit",
        "urn:pomi:problem:service-unavailable"
    ],
    "putUserAvatar": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:unauthenticated",
        "urn:pomi:problem:forbidden",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict",
        "urn:pomi:problem:payload-too-large",
        "urn:pomi:problem:unprocessable-entity",
        "urn:pomi:problem:media-upload-rate-limit",
        "urn:pomi:problem:service-unavailable"
    ],
    "removeCourseTag": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found"
    ],
    "removeEventInterest": [
        "urn:pomi:problem:invalid-request"
    ],
    "replaceBotGrant": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "revokeGroupInvitationLink": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "unfollowGroup": [
        "urn:pomi:problem:invalid-request"
    ],
    "unsubscribeExchangeNotices": [
        "urn:pomi:problem:invalid-request"
    ],
    "updateAuthIdentity": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:admin-identity-managed-by-cli",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateCategory": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict"
    ],
    "updateCurriculums": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-curriculum"
    ],
    "updateExchangeNoticeSubscription": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found"
    ],
    "updateFeedbackReport": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateGroup": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:reference-not-found"
    ],
    "updateGroupEvent": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateGroupPositionDefinition": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "updateGroupRole": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateManagedGroupMembership": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateManagedGroupPositions": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "updatePeriodPlans": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-period-plan"
    ],
    "updateProfessorEvaluation": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-professor-evaluation"
    ],
    "updateStudentCourseAttempts": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-student-course-attempt"
    ],
    "updateStudents": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:reference-not-found",
        "urn:pomi:problem:invalid-student-profile"
    ],
    "updateTag": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:unique-constraint-conflict",
        "urn:pomi:problem:reference-not-found"
    ],
    "updateUser": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateUserGroupMembership": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateUserGroupPositions": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found",
        "urn:pomi:problem:conflict"
    ],
    "updateUserInterest": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:reference-not-found"
    ],
    "updateUserPreferences": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ],
    "updateUserProfile": [
        "urn:pomi:problem:invalid-request",
        "urn:pomi:problem:resource-not-found"
    ]
} as const

export type ProblemType = keyof typeof problemCatalog
export type ProblemByType = {
    "urn:pomi:problem:invalid-request": components['schemas']["InvalidRequestProblem"]
    "urn:pomi:problem:unauthenticated": components['schemas']["UnauthenticatedProblem"]
    "urn:pomi:problem:forbidden": components['schemas']["ForbiddenProblem"]
    "urn:pomi:problem:resource-not-found": components['schemas']["ResourceNotFoundProblem"]
    "urn:pomi:problem:internal-server-error": components['schemas']["InternalServerErrorProblem"]
    "urn:pomi:problem:inconsistent-resource-state": components['schemas']["InconsistentResourceStateProblem"]
    "urn:pomi:problem:service-unavailable": components['schemas']["ServiceUnavailableProblem"]
    "urn:pomi:problem:reference-not-found": components['schemas']["ReferenceNotFoundProblem"]
    "urn:pomi:problem:invalid-professor-evaluation": components['schemas']["InvalidProfessorEvaluationProblem"]
    "urn:pomi:problem:admin-identity-managed-by-cli": components['schemas']["AdminIdentityManagedByCliProblem"]
    "urn:pomi:problem:invalid-curriculum": components['schemas']["InvalidCurriculumProblem"]
    "urn:pomi:problem:invalid-period-plan": components['schemas']["InvalidPeriodPlanProblem"]
    "urn:pomi:problem:unique-constraint-conflict": components['schemas']["UniqueConstraintConflictProblem"]
    "urn:pomi:problem:invalid-student-course-attempt": components['schemas']["InvalidStudentCourseAttemptProblem"]
    "urn:pomi:problem:invalid-student-history-import": components['schemas']["InvalidStudentHistoryImportProblem"]
    "urn:pomi:problem:invalid-student-absence": components['schemas']["InvalidStudentAbsenceProblem"]
    "urn:pomi:problem:invalid-feedback-report": components['schemas']["InvalidFeedbackReportProblem"]
    "urn:pomi:problem:feedback-rate-limit": components['schemas']["FeedbackRateLimitProblem"]
    "urn:pomi:problem:conflict": components['schemas']["ConflictProblem"]
    "urn:pomi:problem:payload-too-large": components['schemas']["PayloadTooLargeProblem"]
    "urn:pomi:problem:unprocessable-entity": components['schemas']["UnprocessableEntityProblem"]
    "urn:pomi:problem:media-upload-rate-limit": components['schemas']["MediaUploadRateLimitProblem"]
    "urn:pomi:problem:group-invitation-link-conflict": components['schemas']["GroupInvitationLinkConflictProblem"]
    "urn:pomi:problem:invalid-student-profile": components['schemas']["InvalidStudentProfileProblem"]
}
export type AnyProblem = ProblemByType[ProblemType]
export type OperationProblem<Name extends keyof typeof operationProblemTypes> =
    ProblemByType[(typeof operationProblemTypes)[Name][number] & ProblemType]
