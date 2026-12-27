import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {
  enumValues as appEnumValues,
  filterCapabilities as appFilterCapabilities,
  operationDefinitions as appOperations,
  operationPaths as appPaths,
  operationProblemTypes as appOperationProblems,
  problemCatalog as appProblems,
  domainModelDefinitions as appDomainModels,
  queryCapabilities as appQueryCapabilities,
  type createStudentAbsencesInput,
  type replaceBotGrantInput,
  type listStudentCourseAttemptsOutput,
} from './generated/app/index.js'
import {
  domainModelDefinitions as dataDomainModels,
  filterCapabilities as dataFilterCapabilities,
  sortCapabilities as dataSortCapabilities,
  operationDefinitions as dataOperations,
  operationPaths as dataPaths,
  type getCatalogProgramsOutput,
  type getClassSchedulesOutput,
  type getCoursesOutput,
  type listCatalogCoursesOutput,
  type listCatalogCoursesInput,
  type listCatalogsOutput,
  type listClassesOutput,
  type listCatalogProgramsOutput,
  type listClassSchedulesOutput,
  type listCoauthorsOutput,
  type listCoursesFilter,
  type listCoursesInput,
  type listCoursesOutput,
  type listStudyPeriodsOutput,
  type listProfessorDataPortalProfilesOutput,
  type listUnitsOutput,
} from './generated/data/index.js'
import type {
  CourseBlockSet as BlockSet,
  Catalog,
  CatalogCourse,
  CatalogProgram,
  Class,
  ClassSchedule,
  Coauthor,
  Course,
  CourseRequirement,
  AnyCourseRequirement,
  PrefixCourseRequirement,
  SpecificCourseRequirement,
  CatalogCoursePrerequisiteItem,
  CourseCatalogCoursePrerequisite,
  SpecialRequirementCatalogCoursePrerequisite,
  CatalogProgramVariant,
  ProgramCatalogProgramVariant,
  SpecializationCatalogProgramVariant,
  ProfessorPosition,
  AcademicPositionAffiliation,
  CareerAcademicPositionAffiliation,
  CollaboratorAcademicPositionAffiliation,
  SeniorAcademicPositionAffiliation,
  VisitingInvitedAcademicPositionAffiliation,
  VisitingSpecialistAcademicPositionAffiliation,
  PostdoctoralProgramAcademicPositionAffiliation,
  ProfessorDataPortalProfileSummary,
  StudyPeriod,
  Unit,
} from './generated/data/domain.js'
import type {
  Category,
  GroupPositionDetail,
  GroupPositionChanges,
  OwnGroupMembership,
  PlanningGuide,
  FeedbackReportTarget,
  FeedbackMessage,
  FeedbackConversationSummary,
  GeneralFeedbackReportTarget,
  FeatureFeedbackReportTarget,
  AcademicResourceFeedbackReportTarget,
  SharedPeriodPlanningPage,
  StudentCourseAttempt,
  UserPublicPerson,
  Tag,
  TagRelatedCourse,
} from './generated/app/domain.js'
import type {
  listCategoriesOutput,
  listCourseTagsOutput,
  listPublicSharedPeriodPlansOutput,
  listUserPeopleOutput,
  listTagCoursesOutput,
  listTagsOutput,
} from './generated/app/index.js'
import { sdkManifest } from './generated/manifest.js'
import type { components as AppComponents } from './generated/app/openapi.js'

type Equal<Left, Right> =
  (<Value>() => Value extends Left ? 1 : 2) extends <
    Value,
  >() => Value extends Right ? 1 : 2
    ? true
    : false
type Assert<Value extends true> = Value
type AssertFalse<Value extends false> = Value
const communityOperations = [
  'listGroupPositionDefinitions', 'createGroupPositionDefinition', 'updateGroupPositionDefinition', 'listGroupPositionOptions',
  'listUserGroupPositions', 'updateUserGroupPositions', 'listManagedGroupPositions', 'updateManagedGroupPositions',
  'listUserGroupFollows', 'followGroup', 'unfollowGroup', 'getUserGroupFollowStates', 'getPublicGroupFollowerCounts',
  'listUserEventInterests', 'markEventInterest', 'removeEventInterest', 'getUserEventInterestStates', 'getPublicGroupEventInterestCounts',
  'listGroupInvitationLinks', 'createGroupInvitationLink', 'revokeGroupInvitationLink',
  'previewPublicGroupInvitationLink', 'previewGroupInvitationLink', 'acceptGroupInvitationLink',
] as const

type DomainTypeAssertions = [
  Assert<Equal<GroupPositionChanges['upserted'][number], GroupPositionDetail>>,
  AssertFalse<'definitionId' extends keyof OwnGroupMembership['positions'][number] ? true : false>,
  Assert<Equal<GroupPositionDetail['definitionId'], number | null>>,
  AssertFalse<null extends FeedbackMessage ? true : false>,
  Assert<Equal<FeedbackConversationSummary['pendingMessage'], FeedbackMessage | null>>,
  Assert<Equal<FeedbackConversationSummary['latestMessage'], FeedbackMessage | null>>,
  Assert<Equal<listCoursesOutput['data'][number], Course>>,
  Assert<Equal<getCoursesOutput, Course>>,
  AssertFalse<'latestCatalogCourse' extends keyof Course ? true : false>,
  Assert<Equal<listClassSchedulesOutput['data'][number], ClassSchedule>>,
  Assert<Equal<getClassSchedulesOutput, ClassSchedule>>,
  Assert<Equal<listUnitsOutput['data'][number], Unit>>,
  Assert<Equal<listCatalogsOutput['data'][number], Catalog>>,
  Assert<Equal<listCatalogCoursesOutput['data'][number], CatalogCourse>>,
  Assert<Equal<listStudyPeriodsOutput['data'][number], StudyPeriod>>,
  Assert<Equal<listClassesOutput['data'][number], Class>>,
  Assert<Equal<listCoauthorsOutput['data'][number], Coauthor>>,
  Assert<
    Equal<
      listProfessorDataPortalProfilesOutput['data'][number],
      ProfessorDataPortalProfileSummary
    >
  >,
  Assert<Equal<listCategoriesOutput['data'][number], Category>>,
  Assert<Equal<listTagsOutput['data'][number], Tag>>,
  Assert<Equal<listCourseTagsOutput['data'][number], Tag>>,
  Assert<Equal<listTagCoursesOutput['data'][number], TagRelatedCourse>>,
  Assert<Equal<listCatalogProgramsOutput['data'][number], CatalogProgram>>,
  Assert<Equal<getCatalogProgramsOutput, CatalogProgram>>,
  Assert<
    Equal<listStudentCourseAttemptsOutput['data'][number], StudentCourseAttempt>
  >,
  Assert<
    Equal<
      listPublicSharedPeriodPlansOutput['data'][number],
      SharedPeriodPlanningPage['data'][number]
    >
  >,
  Assert<Equal<listUserPeopleOutput['data'][number], UserPublicPerson>>,
  AssertFalse<unknown extends PlanningGuide['customCurriculumId'] ? true : false>,
  AssertFalse<'_paths' extends keyof Course ? true : false>,
  AssertFalse<'_paths' extends keyof ClassSchedule ? true : false>,
  AssertFalse<'_paths' extends keyof BlockSet ? true : false>,
  Assert<
    Equal<
      CourseRequirement,
      AnyCourseRequirement | PrefixCourseRequirement | SpecificCourseRequirement
    >
  >,
  Assert<
    Equal<
      PlanningGuide['mode'],
      'NONE' | 'PROGRAM' | 'CUSTOM_CURRICULUM'
    >
  >,
  Assert<
    Equal<
      CatalogCoursePrerequisiteItem,
      | CourseCatalogCoursePrerequisite
      | SpecialRequirementCatalogCoursePrerequisite
    >
  >,
  Assert<
    Equal<
      CatalogProgramVariant,
      ProgramCatalogProgramVariant | SpecializationCatalogProgramVariant
    >
  >,
  Assert<
    Equal<
      AcademicPositionAffiliation,
      | CareerAcademicPositionAffiliation
      | CollaboratorAcademicPositionAffiliation
      | SeniorAcademicPositionAffiliation
      | VisitingInvitedAcademicPositionAffiliation
      | VisitingSpecialistAcademicPositionAffiliation
      | PostdoctoralProgramAcademicPositionAffiliation
    >
  >,
  Assert<
    Equal<
      NonNullable<ProfessorPosition>['affiliation'],
      AcademicPositionAffiliation
    >
  >,
  Assert<
    Equal<
      FeedbackReportTarget,
      | GeneralFeedbackReportTarget
      | FeatureFeedbackReportTarget
      | AcademicResourceFeedbackReportTarget
    >
  >,
]
type SortTermOf<Input> = Input extends { sort?: infer Sort }
  ? NonNullable<Sort> extends ReadonlyArray<infer Term>
    ? Term
    : never
  : never
type SortingTypeAssertions = [
  Assert<
    Equal<
      SortTermOf<listCatalogCoursesInput>['field'],
      'catalogYear' | 'code' | 'name' | 'credits'
    >
  >,
  Assert<
    Equal<SortTermOf<listCatalogCoursesInput>['direction'], 'asc' | 'desc'>
  >,
  AssertFalse<
    [] extends NonNullable<listCatalogCoursesInput['sort']> ? true : false
  >,
  AssertFalse<
    {
      field: 'unknown'
      direction: 'asc'
    } extends SortTermOf<listCatalogCoursesInput>
      ? true
      : false
  >,
]
const domainTypeAssertions = undefined as unknown as DomainTypeAssertions
const sortingTypeAssertions = undefined as unknown as SortingTypeAssertions

test('generates separate operational manifests for Data and App', () => {
  assert.equal(Object.keys(dataOperations).length, 51)
  assert.equal(Object.keys(appOperations).length, 121 + communityOperations.length)
  assert.equal('putGroupBanner' in appOperations, false)
  assert.equal('deleteGroupBanner' in appOperations, false)
  assert.equal(dataOperations.getDataRevisions.authentication, 'public')
  assert.equal(dataOperations.listCourses.target, 'data')
  assert.equal(dataOperations.listCourses.authentication, 'public')
  assert.equal(appOperations.listUserAbsences.target, 'app')
  assert.equal(appOperations.listUserAbsences.authentication, 'required')
  assert.equal(sdkManifest.data.operationDefinitions, dataOperations)
  assert.equal(sdkManifest.app.operationDefinitions, appOperations)
  assert.equal(
    Object.values(dataOperations).filter((operation) => operation.sdk).length,
    51,
  )
  assert.equal(
    Object.values(appOperations).filter((operation) => operation.sdk).length,
    121 + communityOperations.length,
  )
  for (const name of communityOperations) {
    assert.equal(appOperations[name].target, 'app')
    assert.equal(appOperations[name].authentication, (['previewPublicGroupInvitationLink', 'getPublicGroupFollowerCounts', 'getPublicGroupEventInterestCounts'] as readonly string[]).includes(name) ? 'public' : 'required')
    assert.equal(appOperations[name].sdk?.resource, 'groupCommunity')
  }
  assert.equal(appOperations.listUserGroupPositions.pagination?.allowAll, false)
  assert.equal(appOperations.listGroupPositionDefinitions.pagination?.maxPageSize, 100)
  assert.equal(dataOperations.listClasses.sdk?.resource, 'classes')
  assert.equal(dataOperations.listClasses.pagination?.defaultMode, 'page')
  assert.equal(appOperations.listTagCourses.pagination?.defaultMode, 'page')
  assert.equal(
    appOperations.listPublicSharedPeriodPlans.pagination?.defaultMode,
    'page',
  )
})

test('program guide supports no additional language', () => {
  const program: AppComponents['schemas']['ProgramPlanningGuideInputDetails'] = {
    catalogProgramId: 42,
    catalogProgramVariantId: 7,
    languageId: null,
    suggestionId: null,
  }
  assert.equal(program.languageId, null)
})

test('planning guide updates preserve omitted configuration and allow empty selected modes', () => {
  const modeOnly: AppComponents['schemas']['UpdatePeriodPlanningInput'] = {
    guide: { mode: 'PROGRAM' },
  }
  const clear: AppComponents['schemas']['UpdatePeriodPlanningInput'] = {
    guide: { customCurriculumId: null, program: null, manualCourseIds: [] },
  }
  const empty: PlanningGuide = {
    mode: 'CUSTOM_CURRICULUM',
    customCurriculumId: null,
    program: null,
    manualCourseIds: [],
  }
  assert.deepEqual(modeOnly.guide, { mode: 'PROGRAM' })
  assert.equal(clear.guide?.customCurriculumId, null)
  assert.equal(empty.customCurriculumId, null)
})

test('generates type-checked resources and explicit operation bindings', () => {
  for (const target of ['app', 'data']) {
    const resources = readFileSync(
      new URL(`./generated/${target}/resources.ts`, import.meta.url),
      'utf8',
    )
    const bindings = readFileSync(
      new URL(`./generated/${target}/bindings.ts`, import.meta.url),
      'utf8',
    )
    assert.doesNotMatch(resources, /as unknown as/)
    assert.doesNotMatch(bindings, /as unknown as|Object\.fromEntries/)
    assert.match(bindings, /export function bindOperations/)
  }
})

test('generates canonical domain models independently from operation envelopes', () => {
  assert.equal(domainTypeAssertions, undefined)
  assert.equal(sortingTypeAssertions, undefined)
  for (const model of [
    'Course',
    'CatalogProgram',
    'ClassSchedule',
    'Unit',
    'Catalog',
    'CatalogCourse',
    'StudyPeriod',
    'Class',
    'CalendarEvent',
    'CalendarTag',
    'Coordinator',
    'CurriculumSuggestion',
    'DailyMenu',
    'ExchangeNotice',
    'Language',
    'ProfessorDataPortalProfile',
    'Professor',
    'Program',
    'Room',
    'Specialization',
  'ExchangePlaceListItem',
  ]) {
    assert.ok(model in dataDomainModels)
  }
  for (const model of [
    'StudentCourseAttempt',
    'Category',
    'Tag',
    'TagRelatedCourse',
    'FeedbackReportAccepted',
    'StudentAbsence',
    'StudentHistoryImportSummary',
    'Curriculum',
    'UserFriendship',
    'PeriodPlanning',
    'Student',
    'SharedPeriodPlanning',
    'UserPublicPerson',
    'BotIdentity',
    'CurrentUser',
    'BotGrant',
    'ProfessorEvaluationEligibility',
    'CurriculumSummary',
    'ExchangeNoticeSubscription',
    'FeedbackReport',
    'PendingProfessorEvaluation',
    'UserProfile',
  'UserInterest',
  'ProfessorEvaluation',
  'CourseEvaluationSummary',
  'CourseProfessorEvaluationSummary',
  'ProfessorEvaluationSummary',
  ]) {
    assert.ok(model in appDomainModels)
  }
  assert.deepEqual(dataDomainModels.Course, {
    schema: 'CourseEntity',
    transportFields: [],
    identityFields: ['id'],
    readOnlyFields: [],
    relations: {},
  })
  assert.deepEqual(dataDomainModels.ClassSchedule, {
    schema: 'ClassScheduleEntity',
    transportFields: [],
    identityFields: ['id'],
    readOnlyFields: [],
    relations: {
      roomId: { resource: 'rooms', cardinality: 'one' },
      classId: { resource: 'classes', cardinality: 'one' },
      unitId: { resource: 'units', cardinality: 'one', nullable: true },
      courseId: { resource: 'courses', cardinality: 'one' },
      studyPeriodId: { resource: 'studyPeriods', cardinality: 'one' },
    },
  })
  assert.deepEqual(appDomainModels.StudentCourseAttempt, {
    schema: 'StudentCourseAttempt',
    transportFields: [],
    identityFields: ['id'],
    readOnlyFields: [],
    relations: {
      course: { resource: 'courses', cardinality: 'one' },
      studyPeriod: {
        resource: 'studyPeriods',
        cardinality: 'one',
      },
      class: { resource: 'classes', cardinality: 'one', nullable: true },
    },
  })
})

test('generates request inputs with structured filters and bodies', () => {
  const input: listCoursesInput = {
    page: 1,
    filter: { credits: { gte: 4 }, unit: { code: 'IC' } },
  }
  const filter: listCoursesFilter = { credits: { gte: 4 } }
  const absence: createStudentAbsencesInput = {
    userId: 7,
    attemptId: 2,
    body: {
      classScheduleId: 3,
      date: '2026-08-20',
    },
  }
  const grant: replaceBotGrantInput = {
    userId: 7,
    botAuthIdentityId: 8,
    body: { capabilities: ['USER_PROFILE_READ'], authorAuthIdentityId: 9 },
  }

  assert.equal(input.page, 1)
  assert.deepEqual(filter, { credits: { gte: 4 } })
  assert.equal(absence.body.classScheduleId, 3)
  assert.deepEqual(grant.body.capabilities, ['USER_PROFILE_READ'])
})

test('exposes filter capabilities and operation-specific problems', () => {
  assert.deepEqual(
    dataFilterCapabilities.listCourses.fields.find(
      (field) => field.path.join('.') === 'credits',
    )?.operators,
    ['eq', 'ne', 'gt', 'gte', 'lt', 'lte', 'in'],
  )
  assert.deepEqual(appFilterCapabilities.listUserAbsences.fields.map(field => field.path), [['courseAttemptId']])
  assert.ok(
    appOperationProblems.createStudentAbsences.includes(
      'urn:pomi:problem:invalid-student-absence',
    ),
  )
  assert.equal(
    appProblems['urn:pomi:problem:invalid-student-absence'].status,
    422,
  )
  assert.ok(appQueryCapabilities.listUserAbsences.filter)
  assert.ok(appEnumValues.StudentCourseAttemptStatus.length > 1)
  assert.deepEqual(dataSortCapabilities.listCatalogCourses, {
    version: 1,
    fields: ['catalogYear', 'code', 'name', 'credits'],
    default: 'catalogYear:desc,code:asc',
  })
})

test('generates typed path and query builders', () => {
  assert.match(
    dataPaths.listCourses({
      filter: { credits: { gte: 4 } },
    }),
    /filter%5Bcredits%5D%5Bgte%5D=4/,
  )
  assert.equal(
    appPaths.createStudentAbsences({
      userId: 7,
      attemptId: 2,
      body: {
        classScheduleId: 3,
        date: '2026-08-20',
      },
    }),
    '/users/7/course-attempts/2/absences',
  )
  const sortedPath = dataPaths.listCatalogCourses({
    sort: [
      { field: 'credits', direction: 'desc' },
      { field: 'code', direction: 'asc' },
    ],
  })
  assert.equal(
    new URL(sortedPath, 'https://pomi.test').searchParams.get('sort'),
    'credits:desc,code:asc',
  )
})

test('records 201 and 204 success contracts', () => {
  assert.ok(
    appOperations.createStudentAbsences.responses.some(
      (response) => response.status === 201 && response.success,
    ),
  )
  assert.ok(
    appOperations.replaceBotGrant.responses.some(
      (response) => response.status === 204 && response.success,
    ),
  )
})

test('minor community release preserves every previous SDK operation definition', () => {
  const previous = JSON.parse(readFileSync(new URL('./fixtures/community-legacy-sdk-operations.json', import.meta.url), 'utf8')) as Record<string, unknown>
  assert.equal(Object.keys(previous).length, 121)
  for (const [name, definition] of Object.entries(previous)) {
    assert.ok(name in appOperations, `Missing legacy operation ${name}`)
    assert.deepEqual(appOperations[name as keyof typeof appOperations], definition, name)
  }
})
