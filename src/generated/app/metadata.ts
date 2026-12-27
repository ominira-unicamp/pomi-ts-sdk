export const componentSchemas = {
    "InvalidRequestProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-request"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Dados da requisição inválidos"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    400
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/ProblemField"
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidRequestProblem"
        }
    },
    "ProblemField": {
        "type": "object",
        "properties": {
            "code": {
                "type": "string"
            },
            "path": {
                "type": "array",
                "items": {
                    "type": "string"
                }
            },
            "message": {
                "type": "string"
            },
            "details": {
                "type": "object",
                "additionalProperties": {
                    "nullable": true
                }
            }
        },
        "required": [
            "code",
            "path",
            "message"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "ProblemField"
        }
    },
    "UnauthenticatedProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:unauthenticated"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Autenticação necessária"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    401
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "UnauthenticatedProblem"
        }
    },
    "ForbiddenProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:forbidden"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Acesso não permitido"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    403
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "ForbiddenProblem"
        }
    },
    "ResourceNotFoundProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:resource-not-found"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Recurso não encontrado"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    404
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "ResourceNotFoundProblem"
        }
    },
    "ServerErrorProblem": {
        "oneOf": [
            {
                "$ref": "#/components/schemas/InternalServerErrorProblem"
            },
            {
                "$ref": "#/components/schemas/InconsistentResourceStateProblem"
            }
        ],
        "discriminator": {
            "propertyName": "type",
            "mapping": {
                "urn:pomi:problem:internal-server-error": "#/components/schemas/InternalServerErrorProblem",
                "urn:pomi:problem:inconsistent-resource-state": "#/components/schemas/InconsistentResourceStateProblem"
            }
        },
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "ServerErrorProblem"
        }
    },
    "InternalServerErrorProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:internal-server-error"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Não foi possível concluir a ação"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    500
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InternalServerErrorProblem"
        }
    },
    "InconsistentResourceStateProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:inconsistent-resource-state"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Estado interno do recurso inconsistente"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    500
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InconsistentResourceStateProblem"
        }
    },
    "ServiceUnavailableProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:service-unavailable"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Serviço indisponível"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    503
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "ServiceUnavailableProblem"
        }
    },
    "PageProfessorEvaluationSummaries": {
        "type": "object",
        "properties": {
            "data": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/ProfessorEvaluationSummary"
                }
            },
            "quantity": {
                "type": "integer"
            },
            "total": {
                "type": "integer"
            },
            "links": {
                "$ref": "#/components/schemas/PaginationLinks"
            }
        },
        "required": [
            "data",
            "quantity",
            "total",
            "links"
        ],
        "x-pomi-schema": {
            "kind": "page",
            "publicName": "PageProfessorEvaluationSummaries"
        }
    },
    "ProfessorEvaluationSummary": {
        "type": "object",
        "properties": {
            "responseCount": {
                "type": "integer",
                "minimum": 5
            },
            "wouldTakeAgain": {
                "type": "number"
            },
            "fairness": {
                "type": "number"
            },
            "clarity": {
                "type": "number"
            },
            "difficulty": {
                "type": "number"
            },
            "professor": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "name"
                ],
                "additionalProperties": false
            }
        },
        "required": [
            "responseCount",
            "wouldTakeAgain",
            "fairness",
            "clarity",
            "difficulty",
            "professor"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "ProfessorEvaluationSummary"
        }
    },
    "PaginationLinks": {
        "type": "object",
        "properties": {
            "self": {
                "type": "string",
                "format": "uri-reference"
            },
            "first": {
                "type": "string",
                "format": "uri-reference"
            },
            "last": {
                "type": "string",
                "format": "uri-reference"
            },
            "next": {
                "type": "string",
                "nullable": true,
                "format": "uri-reference"
            },
            "previous": {
                "type": "string",
                "nullable": true,
                "format": "uri-reference"
            }
        },
        "required": [
            "self",
            "first",
            "last",
            "next",
            "previous"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "transport",
            "publicName": "PaginationLinks",
            "generate": false
        }
    },
    "PageCourseEvaluationSummaries": {
        "type": "object",
        "properties": {
            "data": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/CourseEvaluationSummary"
                }
            },
            "quantity": {
                "type": "integer"
            },
            "total": {
                "type": "integer"
            },
            "links": {
                "$ref": "#/components/schemas/PaginationLinks"
            }
        },
        "required": [
            "data",
            "quantity",
            "total",
            "links"
        ],
        "x-pomi-schema": {
            "kind": "page",
            "publicName": "PageCourseEvaluationSummaries"
        }
    },
    "CourseEvaluationSummary": {
        "type": "object",
        "properties": {
            "responseCount": {
                "type": "integer",
                "minimum": 5
            },
            "wouldTakeAgain": {
                "type": "number"
            },
            "fairness": {
                "type": "number"
            },
            "clarity": {
                "type": "number"
            },
            "difficulty": {
                "type": "number"
            },
            "course": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "code": {
                        "type": "string"
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "code",
                    "name"
                ],
                "additionalProperties": false
            }
        },
        "required": [
            "responseCount",
            "wouldTakeAgain",
            "fairness",
            "clarity",
            "difficulty",
            "course"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "CourseEvaluationSummary"
        }
    },
    "CourseProfessorEvaluationSummary": {
        "type": "object",
        "properties": {
            "responseCount": {
                "type": "integer",
                "minimum": 5
            },
            "wouldTakeAgain": {
                "type": "number"
            },
            "fairness": {
                "type": "number"
            },
            "clarity": {
                "type": "number"
            },
            "difficulty": {
                "type": "number"
            },
            "course": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "code": {
                        "type": "string"
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "code",
                    "name"
                ],
                "additionalProperties": false
            },
            "professor": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "name"
                ],
                "additionalProperties": false
            }
        },
        "required": [
            "responseCount",
            "wouldTakeAgain",
            "fairness",
            "clarity",
            "difficulty",
            "course",
            "professor"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "CourseProfessorEvaluationSummary"
        }
    },
    "ProfessorEvaluationEligibility": {
        "type": "object",
        "properties": {
            "eligible": {
                "type": "boolean"
            },
            "evaluation": {
                "$ref": "#/components/schemas/ProfessorEvaluation"
            }
        },
        "required": [
            "eligible",
            "evaluation"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "ProfessorEvaluationEligibility"
        }
    },
    "ProfessorEvaluation": {
        "type": "object",
        "nullable": true,
        "properties": {
            "wouldTakeAgain": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            },
            "fairness": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            },
            "clarity": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            },
            "difficulty": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            },
            "id": {
                "type": "integer"
            },
            "userId": {
                "type": "integer"
            },
            "classId": {
                "type": "integer"
            },
            "professorId": {
                "type": "integer"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "wouldTakeAgain",
            "fairness",
            "clarity",
            "difficulty",
            "id",
            "userId",
            "classId",
            "professorId",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "ProfessorEvaluation",
            "identityFields": [
                "id"
            ]
        }
    },
    "ReferenceNotFoundProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:reference-not-found"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Referência não encontrada"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/ProblemField"
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "ReferenceNotFoundProblem"
        }
    },
    "InvalidProfessorEvaluationProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-professor-evaluation"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Avaliação de professor inválida"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidProfessorEvaluationProblem"
        }
    },
    "ProfessorEvaluationBody": {
        "type": "object",
        "properties": {
            "wouldTakeAgain": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            },
            "fairness": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            },
            "clarity": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            },
            "difficulty": {
                "type": "integer",
                "minimum": 1,
                "maximum": 5
            }
        },
        "required": [
            "wouldTakeAgain",
            "fairness",
            "clarity",
            "difficulty"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "ProfessorEvaluationBody"
        }
    },
    "PendingProfessorEvaluation": {
        "type": "object",
        "properties": {
            "attemptId": {
                "type": "integer"
            },
            "class": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "code": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "code"
                ]
            },
            "course": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "code": {
                        "type": "string"
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "code",
                    "name"
                ]
            },
            "professor": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "name"
                ]
            }
        },
        "required": [
            "attemptId",
            "class",
            "course",
            "professor"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "PendingProfessorEvaluation"
        }
    },
    "CurrentUserEntity": {
        "type": "object",
        "properties": {
            "principalId": {
                "type": "integer"
            },
            "authIdentityId": {
                "type": "integer"
            },
            "kind": {
                "type": "string",
                "enum": [
                    "HUMAN",
                    "SERVICE"
                ]
            },
            "userId": {
                "type": "integer",
                "nullable": true
            },
            "serviceAccountId": {
                "type": "integer",
                "nullable": true
            },
            "roles": {
                "type": "array",
                "items": {
                    "type": "string"
                }
            },
            "capabilities": {
                "type": "array",
                "items": {
                    "type": "string"
                }
            },
            "studentId": {
                "type": "integer",
                "nullable": true
            },
            "welcomePending": {
                "type": "boolean"
            }
        },
        "required": [
            "principalId",
            "authIdentityId",
            "kind",
            "userId",
            "serviceAccountId",
            "roles",
            "capabilities",
            "studentId",
            "welcomePending"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "CurrentUser",
            "identityFields": [
                "principalId"
            ]
        }
    },
    "BotIdentityEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "displayName": {
                "type": "string",
                "nullable": true
            }
        },
        "required": [
            "id",
            "displayName"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "BotIdentity",
            "identityFields": [
                "id"
            ]
        }
    },
    "BotGrantEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "userId": {
                "type": "integer"
            },
            "botAuthIdentityId": {
                "type": "integer"
            },
            "grantedByAuthIdentityId": {
                "type": "integer"
            },
            "revokedByAuthIdentityId": {
                "type": "integer",
                "nullable": true
            },
            "capability": {
                "$ref": "#/components/schemas/UserCapability"
            },
            "createdAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "revokedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "botAuthIdentity": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "displayName": {
                        "type": "string",
                        "nullable": true
                    }
                },
                "required": [
                    "id",
                    "displayName"
                ]
            }
        },
        "required": [
            "id",
            "userId",
            "botAuthIdentityId",
            "grantedByAuthIdentityId",
            "revokedByAuthIdentityId",
            "capability",
            "createdAt",
            "revokedAt",
            "botAuthIdentity"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "BotGrant",
            "identityFields": [
                "id"
            ]
        }
    },
    "UserCapability": {
        "type": "string",
        "enum": [
            "USER_PROFILE_READ",
            "USER_PROFILE_WRITE",
            "USER_HISTORY_READ",
            "USER_HISTORY_WRITE",
            "USER_PLANNING_READ",
            "USER_PLANNING_WRITE",
            "USER_SOCIAL_READ",
            "USER_SOCIAL_WRITE",
            "USER_FEEDBACK_READ",
            "USER_FEEDBACK_WRITE"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "UserCapability"
        }
    },
    "ReplaceBotGrantBody": {
        "type": "object",
        "properties": {
            "capabilities": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/UserCapability"
                }
            },
            "authorAuthIdentityId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            }
        },
        "required": [
            "capabilities",
            "authorAuthIdentityId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "ReplaceBotGrantBody"
        }
    },
    "AuthIdentityEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "principalId": {
                "type": "integer"
            },
            "userId": {
                "type": "integer",
                "nullable": true
            },
            "serviceAccountId": {
                "type": "integer",
                "nullable": true
            },
            "issuer": {
                "type": "string"
            },
            "subject": {
                "type": "string"
            },
            "email": {
                "type": "string",
                "nullable": true
            },
            "displayName": {
                "type": "string",
                "nullable": true
            },
            "status": {
                "$ref": "#/components/schemas/AuthIdentityStatus"
            },
            "roles": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "authIdentityId": {
                            "type": "integer"
                        },
                        "role": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "authIdentityId",
                        "role"
                    ]
                }
            },
            "capabilities": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "authIdentityId": {
                            "type": "integer"
                        },
                        "capability": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "authIdentityId",
                        "capability"
                    ]
                }
            }
        },
        "required": [
            "id",
            "principalId",
            "userId",
            "serviceAccountId",
            "issuer",
            "subject",
            "email",
            "displayName",
            "status",
            "roles",
            "capabilities"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "AuthIdentity",
            "identityFields": [
                "id"
            ]
        }
    },
    "AuthIdentityStatus": {
        "type": "string",
        "enum": [
            "ACTIVE",
            "DISABLED"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "AuthIdentityStatus"
        }
    },
    "CreateBotAuthIdentityBody": {
        "type": "object",
        "properties": {
            "issuer": {
                "type": "string",
                "format": "uri"
            },
            "subject": {
                "type": "string",
                "minLength": 1
            },
            "displayName": {
                "type": "string",
                "minLength": 1,
                "maxLength": 200
            },
            "capabilities": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/AuthCapability"
                },
                "default": []
            }
        },
        "required": [
            "issuer",
            "subject",
            "displayName"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "CreateBotAuthIdentityBody"
        }
    },
    "AuthCapability": {
        "type": "string",
        "enum": [
            "ACADEMIC_WRITE"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "AuthCapability"
        }
    },
    "AdminIdentityManagedByCliProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:admin-identity-managed-by-cli"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Identidade administrada pela linha de comando"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    403
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "AdminIdentityManagedByCliProblem"
        }
    },
    "PatchAuthIdentityBody": {
        "type": "object",
        "properties": {
            "status": {
                "$ref": "#/components/schemas/AuthIdentityStatus"
            },
            "displayName": {
                "type": "string",
                "minLength": 1,
                "maxLength": 200
            },
            "capabilities": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/AuthCapability"
                }
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "PatchAuthIdentityBody"
        }
    },
    "UserEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "principalId": {
                "type": "integer"
            },
            "name": {
                "type": "string",
                "nullable": true
            },
            "studentId": {
                "type": "integer",
                "nullable": true
            }
        },
        "required": [
            "id",
            "principalId",
            "name",
            "studentId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "User",
            "identityFields": [
                "id"
            ]
        }
    },
    "UserPreferences": {
        "type": "object",
        "properties": {
            "favoriteCurriculumId": {
                "type": "integer",
                "nullable": true
            }
        },
        "required": [
            "favoriteCurriculumId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "UserPreferences"
        }
    },
    "CurriculumEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "userId": {
                "type": "integer"
            },
            "name": {
                "type": "string"
            },
            "isFavorite": {
                "type": "boolean"
            },
            "selection": {
                "type": "object",
                "properties": {
                    "catalogProgramId": {
                        "type": "integer",
                        "nullable": true
                    },
                    "catalogProgramVariantId": {
                        "type": "integer",
                        "nullable": true
                    },
                    "languageId": {
                        "type": "integer",
                        "nullable": true
                    }
                },
                "required": [
                    "catalogProgramId",
                    "catalogProgramVariantId",
                    "languageId"
                ],
                "additionalProperties": false
            },
            "planningStart": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "year": {
                        "type": "integer"
                    },
                    "semester": {
                        "anyOf": [
                            {
                                "type": "number",
                                "enum": [
                                    1
                                ]
                            },
                            {
                                "type": "number",
                                "enum": [
                                    2
                                ]
                            }
                        ]
                    },
                    "semesterNumber": {
                        "type": "integer",
                        "minimum": 0,
                        "exclusiveMinimum": true
                    }
                },
                "required": [
                    "year",
                    "semester",
                    "semesterNumber"
                ],
                "additionalProperties": false
            },
            "currentPeriodId": {
                "type": "integer",
                "nullable": true
            },
            "courses": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "courseId": {
                            "type": "integer"
                        },
                        "periodId": {
                            "type": "integer",
                            "nullable": true
                        },
                        "name": {
                            "type": "string"
                        },
                        "code": {
                            "type": "string"
                        },
                        "credits": {
                            "type": "integer"
                        }
                    },
                    "required": [
                        "courseId",
                        "periodId",
                        "name",
                        "code",
                        "credits"
                    ],
                    "additionalProperties": false
                }
            },
            "periods": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer"
                        },
                        "position": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        }
                    },
                    "required": [
                        "id",
                        "position"
                    ],
                    "additionalProperties": false
                }
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "userId",
            "name",
            "isFavorite",
            "selection",
            "planningStart",
            "currentPeriodId",
            "courses",
            "periods",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "Curriculum",
            "identityFields": [
                "id"
            ]
        }
    },
    "CurriculumSummaryEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "userId": {
                "type": "integer"
            },
            "name": {
                "type": "string"
            },
            "isFavorite": {
                "type": "boolean"
            },
            "selection": {
                "type": "object",
                "properties": {
                    "catalogProgramId": {
                        "type": "integer",
                        "nullable": true
                    },
                    "catalogProgramVariantId": {
                        "type": "integer",
                        "nullable": true
                    },
                    "languageId": {
                        "type": "integer",
                        "nullable": true
                    }
                },
                "required": [
                    "catalogProgramId",
                    "catalogProgramVariantId",
                    "languageId"
                ],
                "additionalProperties": false
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "userId",
            "name",
            "isFavorite",
            "selection",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "CurriculumSummary",
            "identityFields": [
                "id"
            ]
        }
    },
    "InvalidCurriculumProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-curriculum"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Planejamento curricular inválido"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ]
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidCurriculumProblem"
        }
    },
    "PeriodPlanningEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "userId": {
                "type": "integer"
            },
            "name": {
                "type": "string"
            },
            "studyPeriodId": {
                "type": "integer"
            },
            "studyPeriodYear": {
                "type": "integer"
            },
            "studyPeriodYearPeriod": {
                "$ref": "#/components/schemas/YearPeriod"
            },
            "visibility": {
                "$ref": "#/components/schemas/PlanningVisibility"
            },
            "shareId": {
                "type": "string",
                "format": "uuid"
            },
            "guide": {
                "$ref": "#/components/schemas/PlanningGuide"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            },
            "classes": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/PeriodPlanningClass"
                }
            }
        },
        "required": [
            "id",
            "userId",
            "name",
            "studyPeriodId",
            "studyPeriodYear",
            "studyPeriodYearPeriod",
            "visibility",
            "shareId",
            "guide",
            "createdAt",
            "updatedAt",
            "classes"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "PeriodPlanning",
            "identityFields": [
                "id"
            ],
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
        }
    },
    "YearPeriod": {
        "type": "string",
        "enum": [
            "SUMMER",
            "FIRST_SEMESTER",
            "WINTER",
            "SECOND_SEMESTER"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "YearPeriod"
        }
    },
    "PlanningVisibility": {
        "type": "string",
        "enum": [
            "PRIVATE",
            "FRIENDS",
            "PUBLIC"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "PlanningVisibility"
        }
    },
    "PlanningGuide": {
        "type": "object",
        "properties": {
            "mode": {
                "type": "string",
                "enum": [
                    "NONE",
                    "PROGRAM",
                    "CUSTOM_CURRICULUM"
                ]
            },
            "customCurriculumId": {
                "type": "integer",
                "nullable": true
            },
            "program": {
                "$ref": "#/components/schemas/ProgramPlanningGuideDetails"
            },
            "manualCourseIds": {
                "type": "array",
                "items": {
                    "type": "integer"
                }
            }
        },
        "required": [
            "mode",
            "customCurriculumId",
            "program",
            "manualCourseIds"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "PlanningGuide"
        }
    },
    "ProgramPlanningGuideDetails": {
        "type": "object",
        "nullable": true,
        "properties": {
            "catalogProgramId": {
                "type": "integer"
            },
            "catalogProgramVariantId": {
                "type": "integer"
            },
            "languageId": {
                "type": "integer",
                "nullable": true
            },
            "suggestionId": {
                "type": "integer",
                "nullable": true
            }
        },
        "required": [
            "catalogProgramId",
            "catalogProgramVariantId",
            "languageId",
            "suggestionId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "ProgramPlanningGuideDetails"
        }
    },
    "PeriodPlanningClass": {
        "type": "object",
        "properties": {
            "isActive": {
                "type": "boolean"
            },
            "id": {
                "type": "integer"
            },
            "code": {
                "type": "string"
            },
            "reservationPrograms": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer"
                        },
                        "code": {
                            "type": "integer"
                        },
                        "name": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "id",
                        "code",
                        "name"
                    ],
                    "additionalProperties": false
                }
            },
            "courseId": {
                "type": "integer"
            },
            "courseCode": {
                "type": "string"
            },
            "courseCredits": {
                "type": "number"
            },
            "professors": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/PeriodPlanningProfessor"
                }
            },
            "classSchedules": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/PeriodPlanningSchedule"
                }
            }
        },
        "required": [
            "isActive",
            "id",
            "code",
            "reservationPrograms",
            "courseId",
            "courseCode",
            "courseCredits",
            "professors",
            "classSchedules"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "PeriodPlanningClass"
        }
    },
    "PeriodPlanningProfessor": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "name": {
                "type": "string"
            }
        },
        "required": [
            "id",
            "name"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "PeriodPlanningProfessor"
        }
    },
    "PeriodPlanningSchedule": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "dayOfWeek": {
                "$ref": "#/components/schemas/DayOfWeek"
            },
            "start": {
                "type": "string"
            },
            "end": {
                "type": "string"
            },
            "roomId": {
                "type": "integer"
            },
            "roomCode": {
                "type": "string"
            }
        },
        "required": [
            "id",
            "dayOfWeek",
            "start",
            "end",
            "roomId",
            "roomCode"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "PeriodPlanningSchedule"
        }
    },
    "DayOfWeek": {
        "type": "string",
        "enum": [
            "MONDAY",
            "TUESDAY",
            "WEDNESDAY",
            "THURSDAY",
            "FRIDAY",
            "SATURDAY",
            "SUNDAY"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "DayOfWeek"
        }
    },
    "InvalidPeriodPlanProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-period-plan"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Planejamento de semestre inválido"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ]
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidPeriodPlanProblem"
        }
    },
    "CreatePeriodPlanningInput": {
        "type": "object",
        "properties": {
            "name": {
                "type": "string",
                "minLength": 1
            },
            "studyPeriodId": {
                "type": "integer"
            },
            "guide": {
                "$ref": "#/components/schemas/PlanningGuideInput"
            },
            "classes": {
                "type": "array",
                "items": {
                    "type": "integer"
                }
            }
        },
        "required": [
            "studyPeriodId",
            "classes"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "CreatePeriodPlanningInput"
        }
    },
    "PlanningGuideInput": {
        "type": "object",
        "properties": {
            "mode": {
                "type": "string",
                "enum": [
                    "NONE",
                    "PROGRAM",
                    "CUSTOM_CURRICULUM"
                ]
            },
            "customCurriculumId": {
                "type": "integer",
                "nullable": true
            },
            "program": {
                "$ref": "#/components/schemas/ProgramPlanningGuideInputDetails"
            },
            "manualCourseIds": {
                "type": "array",
                "items": {
                    "type": "integer"
                },
                "default": []
            }
        },
        "required": [
            "mode"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "PlanningGuideInput"
        }
    },
    "ProgramPlanningGuideInputDetails": {
        "type": "object",
        "nullable": true,
        "properties": {
            "catalogProgramId": {
                "type": "integer"
            },
            "catalogProgramVariantId": {
                "type": "integer"
            },
            "languageId": {
                "type": "integer",
                "nullable": true
            },
            "suggestionId": {
                "type": "integer",
                "nullable": true
            }
        },
        "required": [
            "catalogProgramId",
            "catalogProgramVariantId",
            "languageId",
            "suggestionId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "ProgramPlanningGuideInputDetails"
        }
    },
    "UpdatePeriodPlanningInput": {
        "type": "object",
        "properties": {
            "name": {
                "type": "string",
                "minLength": 1
            },
            "visibility": {
                "$ref": "#/components/schemas/PlanningVisibility"
            },
            "guide": {
                "$ref": "#/components/schemas/PlanningGuidePatch"
            },
            "classes": {
                "type": "object",
                "properties": {
                    "set": {
                        "type": "array",
                        "items": {
                            "type": "integer"
                        }
                    },
                    "add": {
                        "type": "array",
                        "items": {
                            "type": "integer"
                        }
                    },
                    "remove": {
                        "type": "array",
                        "items": {
                            "type": "integer"
                        }
                    }
                }
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "UpdatePeriodPlanningInput"
        }
    },
    "PlanningGuidePatch": {
        "type": "object",
        "properties": {
            "mode": {
                "type": "string",
                "enum": [
                    "NONE",
                    "PROGRAM",
                    "CUSTOM_CURRICULUM"
                ]
            },
            "customCurriculumId": {
                "type": "integer",
                "nullable": true
            },
            "program": {
                "$ref": "#/components/schemas/ProgramPlanningGuideInputDetails"
            },
            "manualCourseIds": {
                "type": "array",
                "items": {
                    "type": "integer"
                }
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "PlanningGuidePatch"
        }
    },
    "SharedPeriodPlanningPage": {
        "type": "object",
        "properties": {
            "data": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/SharedPeriodPlanning"
                }
            },
            "quantity": {
                "type": "integer"
            },
            "total": {
                "type": "integer"
            },
            "links": {
                "$ref": "#/components/schemas/PaginationLinks"
            }
        },
        "required": [
            "data",
            "quantity",
            "total",
            "links"
        ],
        "x-pomi-schema": {
            "kind": "page",
            "publicName": "SharedPeriodPlanningPage"
        }
    },
    "SharedPeriodPlanning": {
        "type": "object",
        "properties": {
            "shareId": {
                "type": "string",
                "format": "uuid"
            },
            "name": {
                "type": "string"
            },
            "visibility": {
                "$ref": "#/components/schemas/SharedPlanningVisibility"
            },
            "studyPeriodId": {
                "type": "integer"
            },
            "studyPeriodYear": {
                "type": "integer"
            },
            "studyPeriodYearPeriod": {
                "$ref": "#/components/schemas/YearPeriod"
            },
            "owner": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "publicId": {
                        "type": "string",
                        "format": "uuid"
                    },
                    "displayName": {
                        "type": "string"
                    },
                    "avatarMediaId": {
                        "type": "string",
                        "nullable": true,
                        "format": "uuid"
                    }
                },
                "required": [
                    "publicId",
                    "displayName",
                    "avatarMediaId"
                ],
                "additionalProperties": false
            },
            "classes": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/PeriodPlanningClass"
                }
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "shareId",
            "name",
            "visibility",
            "studyPeriodId",
            "studyPeriodYear",
            "studyPeriodYearPeriod",
            "owner",
            "classes",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "SharedPeriodPlanning",
            "identityFields": [
                "shareId"
            ],
            "relations": {
                "classes": {
                    "resource": "classes",
                    "cardinality": "many"
                }
            }
        }
    },
    "SharedPlanningVisibility": {
        "type": "string",
        "enum": [
            "FRIENDS",
            "PUBLIC"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "SharedPlanningVisibility"
        }
    },
    "StudentCourseAttempt": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "userId": {
                "type": "integer"
            },
            "courseId": {
                "type": "integer"
            },
            "studyPeriodId": {
                "type": "integer"
            },
            "classId": {
                "type": "integer",
                "nullable": true
            },
            "evaluationMode": {
                "$ref": "#/components/schemas/CourseEvaluationMode"
            },
            "status": {
                "$ref": "#/components/schemas/StudentCourseAttemptStatus"
            },
            "grade": {
                "type": "number",
                "nullable": true
            },
            "origin": {
                "$ref": "#/components/schemas/AcademicOccurrenceOrigin"
            },
            "isFromOtherAdmission": {
                "type": "boolean"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            },
            "course": {
                "$ref": "#/components/schemas/CourseAttemptCourse"
            },
            "studyPeriod": {
                "$ref": "#/components/schemas/CourseAttemptStudyPeriod"
            },
            "class": {
                "$ref": "#/components/schemas/CourseAttemptClass"
            }
        },
        "required": [
            "id",
            "userId",
            "courseId",
            "studyPeriodId",
            "classId",
            "evaluationMode",
            "status",
            "grade",
            "origin",
            "isFromOtherAdmission",
            "createdAt",
            "updatedAt",
            "course",
            "studyPeriod",
            "class"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "StudentCourseAttempt",
            "identityFields": [
                "id"
            ],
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
        }
    },
    "CourseEvaluationMode": {
        "type": "string",
        "enum": [
            "GRADE_AND_ATTENDANCE",
            "ATTENDANCE",
            "CONCEPT"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "CourseEvaluationMode"
        }
    },
    "StudentCourseAttemptStatus": {
        "type": "string",
        "enum": [
            "ENROLLED",
            "DROPPED",
            "APPROVED",
            "FAILED_BY_GRADE",
            "APPROVED_BY_ATTENDANCE",
            "APPROVED_BY_PROFICIENCY",
            "FAILED_BY_ATTENDANCE",
            "SUFFICIENT",
            "INSUFFICIENT"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "StudentCourseAttemptStatus"
        }
    },
    "AcademicOccurrenceOrigin": {
        "type": "string",
        "enum": [
            "UNKNOWN",
            "REGULAR",
            "PROFICIENCY",
            "CREDIT_TRANSFER"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "AcademicOccurrenceOrigin"
        }
    },
    "CourseAttemptCourse": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "code": {
                "type": "string"
            },
            "name": {
                "type": "string"
            },
            "credits": {
                "type": "integer"
            },
            "unit": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "id": {
                        "type": "integer"
                    },
                    "code": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "code"
                ]
            }
        },
        "required": [
            "id",
            "code",
            "name",
            "credits",
            "unit"
        ],
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "CourseAttemptCourse"
        }
    },
    "CourseAttemptStudyPeriod": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "year": {
                "type": "integer"
            },
            "yearPeriod": {
                "$ref": "#/components/schemas/YearPeriod"
            }
        },
        "required": [
            "id",
            "year",
            "yearPeriod"
        ],
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "CourseAttemptStudyPeriod"
        }
    },
    "CourseAttemptClass": {
        "type": "object",
        "nullable": true,
        "properties": {
            "isActive": {
                "type": "boolean"
            },
            "id": {
                "type": "integer"
            },
            "code": {
                "type": "string"
            },
            "professors": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer"
                        },
                        "name": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "id",
                        "name"
                    ]
                }
            }
        },
        "required": [
            "isActive",
            "id",
            "code",
            "professors"
        ],
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "CourseAttemptClass"
        }
    },
    "UniqueConstraintConflictProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:unique-constraint-conflict"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Informação já utilizada"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    409
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/ProblemField"
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "UniqueConstraintConflictProblem"
        }
    },
    "InvalidStudentCourseAttemptProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-student-course-attempt"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Tentativa de disciplina inválida"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidStudentCourseAttemptProblem"
        }
    },
    "CreateStudentCourseAttemptInput": {
        "type": "object",
        "properties": {
            "courseId": {
                "type": "integer"
            },
            "studyPeriodId": {
                "type": "integer",
                "nullable": true
            },
            "classId": {
                "type": "integer",
                "nullable": true
            },
            "status": {
                "$ref": "#/components/schemas/StudentCourseAttemptStatus"
            },
            "grade": {
                "type": "number",
                "nullable": true,
                "minimum": 0,
                "maximum": 10
            },
            "origin": {
                "$ref": "#/components/schemas/AcademicOccurrenceOrigin"
            },
            "isFromOtherAdmission": {
                "type": "boolean"
            }
        },
        "required": [
            "courseId",
            "status"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "CreateStudentCourseAttemptInput"
        }
    },
    "UpdateStudentCourseAttemptInput": {
        "type": "object",
        "properties": {
            "studyPeriodId": {
                "type": "integer",
                "nullable": true
            },
            "classId": {
                "type": "integer",
                "nullable": true
            },
            "status": {
                "$ref": "#/components/schemas/StudentCourseAttemptStatus"
            },
            "grade": {
                "type": "number",
                "nullable": true,
                "minimum": 0,
                "maximum": 10
            },
            "origin": {
                "$ref": "#/components/schemas/AcademicOccurrenceOrigin"
            },
            "isFromOtherAdmission": {
                "type": "boolean"
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "UpdateStudentCourseAttemptInput"
        }
    },
    "StudentHistoryImportSummary": {
        "type": "object",
        "properties": {
            "created": {
                "type": "integer",
                "minimum": 0
            },
            "updated": {
                "type": "integer",
                "minimum": 0
            },
            "skipped": {
                "type": "integer",
                "minimum": 0
            },
            "warnings": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "year": {
                            "type": "integer",
                            "nullable": true
                        },
                        "yearPeriod": {
                            "type": "string",
                            "nullable": true
                        },
                        "code": {
                            "type": "string",
                            "nullable": true
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "year",
                        "yearPeriod",
                        "code",
                        "message"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "created",
            "updated",
            "skipped",
            "warnings"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "StudentHistoryImportSummary"
        }
    },
    "InvalidStudentHistoryImportProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-student-history-import"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Importação de histórico escolar inválida"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidStudentHistoryImportProblem"
        }
    },
    "StudentHistoryImportBody": {
        "type": "object",
        "properties": {
            "format": {
                "type": "string",
                "enum": [
                    "pomi-student-history"
                ]
            },
            "version": {
                "type": "number",
                "enum": [
                    1
                ]
            },
            "student": {
                "type": "object",
                "properties": {
                    "ra": {
                        "type": "string",
                        "pattern": "^\\d{6}$"
                    }
                },
                "required": [
                    "ra"
                ]
            },
            "semesters": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "year": {
                            "type": "integer",
                            "minimum": 1900,
                            "maximum": 9999
                        },
                        "yearPeriod": {
                            "$ref": "#/components/schemas/YearPeriod"
                        },
                        "courses": {
                            "type": "array",
                            "items": {
                                "type": "object",
                                "properties": {
                                    "code": {
                                        "type": "string",
                                        "minLength": 1
                                    },
                                    "name": {
                                        "type": "string",
                                        "minLength": 1
                                    },
                                    "classCode": {
                                        "type": "string",
                                        "nullable": true,
                                        "minLength": 1
                                    },
                                    "grade": {
                                        "type": "number",
                                        "nullable": true,
                                        "minimum": 0,
                                        "maximum": 10
                                    },
                                    "workloadHours": {
                                        "type": "integer",
                                        "nullable": true,
                                        "minimum": 0
                                    },
                                    "credits": {
                                        "type": "integer",
                                        "nullable": true,
                                        "minimum": 0
                                    },
                                    "origin": {
                                        "type": "string",
                                        "enum": [
                                            "UNKNOWN",
                                            "REGULAR",
                                            "PROFICIENCY",
                                            "CREDIT_TRANSFER"
                                        ]
                                    },
                                    "status": {
                                        "$ref": "#/components/schemas/HistoryCourseStatus"
                                    }
                                },
                                "required": [
                                    "code",
                                    "name",
                                    "grade",
                                    "workloadHours",
                                    "credits",
                                    "status"
                                ]
                            }
                        }
                    },
                    "required": [
                        "year",
                        "yearPeriod",
                        "courses"
                    ]
                },
                "minItems": 1
            }
        },
        "required": [
            "format",
            "version",
            "student",
            "semesters"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "StudentHistoryImportBody"
        }
    },
    "HistoryCourseStatus": {
        "type": "string",
        "enum": [
            "ENROLLED",
            "APPROVED",
            "APPROVED_BY_ATTENDANCE",
            "APPROVED_BY_PROFICIENCY",
            "DROPPED",
            "FAILED_BY_ATTENDANCE",
            "SUFFICIENT",
            "INSUFFICIENT",
            "FAILED_BY_GRADE"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "HistoryCourseStatus"
        }
    },
    "StudentAbsence": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "studentCourseAttemptId": {
                "type": "integer"
            },
            "classScheduleId": {
                "type": "integer"
            },
            "date": {
                "type": "string",
                "format": "date"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            },
            "studyPeriodId": {
                "type": "integer"
            },
            "studyPeriodYear": {
                "type": "integer"
            },
            "studyPeriodYearPeriod": {
                "$ref": "#/components/schemas/YearPeriod"
            },
            "courseId": {
                "type": "integer"
            },
            "courseCode": {
                "type": "string"
            },
            "classId": {
                "type": "integer"
            },
            "classCode": {
                "type": "string"
            },
            "dayOfWeek": {
                "$ref": "#/components/schemas/DayOfWeek"
            },
            "start": {
                "type": "string"
            },
            "end": {
                "type": "string"
            }
        },
        "required": [
            "id",
            "studentCourseAttemptId",
            "classScheduleId",
            "date",
            "createdAt",
            "updatedAt",
            "studyPeriodId",
            "studyPeriodYear",
            "studyPeriodYearPeriod",
            "courseId",
            "courseCode",
            "classId",
            "classCode",
            "dayOfWeek",
            "start",
            "end"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "StudentAbsence",
            "identityFields": [
                "id"
            ]
        }
    },
    "InvalidStudentAbsenceProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-student-absence"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Falta inválida"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidStudentAbsenceProblem"
        }
    },
    "CreateStudentAbsenceBody": {
        "type": "object",
        "properties": {
            "classScheduleId": {
                "type": "integer"
            },
            "date": {
                "type": "string",
                "format": "date"
            }
        },
        "required": [
            "classScheduleId",
            "date"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "CreateStudentAbsenceBody"
        }
    },
    "UserProfile": {
        "type": "object",
        "properties": {
            "publicId": {
                "type": "string",
                "format": "uuid"
            },
            "displayName": {
                "type": "string"
            },
            "avatarMediaId": {
                "type": "string",
                "nullable": true,
                "format": "uuid"
            },
            "bio": {
                "type": "string",
                "nullable": true
            },
            "interests": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "id",
                        "name"
                    ],
                    "additionalProperties": false
                }
            },
            "currentCourses": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/StudentCurrentCourse"
                }
            },
            "program": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "code": {
                        "anyOf": [
                            {
                                "type": "string"
                            },
                            {
                                "type": "number"
                            }
                        ]
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "code",
                    "name"
                ],
                "additionalProperties": false
            },
            "specialization": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "code": {
                        "anyOf": [
                            {
                                "type": "string"
                            },
                            {
                                "type": "number"
                            }
                        ]
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "code",
                    "name"
                ],
                "additionalProperties": false
            },
            "entryYear": {
                "type": "integer",
                "nullable": true
            },
            "enabled": {
                "type": "boolean"
            },
            "currentCoursesVisibility": {
                "$ref": "#/components/schemas/StudentProfileVisibility"
            }
        },
        "required": [
            "publicId",
            "displayName",
            "avatarMediaId",
            "bio",
            "interests",
            "currentCourses",
            "program",
            "specialization",
            "entryYear",
            "enabled",
            "currentCoursesVisibility"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "UserProfile",
            "identityFields": [
                "publicId"
            ]
        }
    },
    "StudentCurrentCourse": {
        "type": "object",
        "properties": {
            "courseCode": {
                "type": "string"
            },
            "courseName": {
                "type": "string"
            },
            "classCode": {
                "type": "string",
                "nullable": true
            },
            "schedules": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "dayOfWeek": {
                            "$ref": "#/components/schemas/DayOfWeek"
                        },
                        "start": {
                            "type": "string"
                        },
                        "end": {
                            "type": "string"
                        },
                        "roomCode": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "id",
                        "dayOfWeek",
                        "start",
                        "end",
                        "roomCode"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "courseCode",
            "courseName",
            "classCode",
            "schedules"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "StudentCurrentCourse"
        }
    },
    "StudentProfileVisibility": {
        "type": "string",
        "enum": [
            "PRIVATE",
            "FRIENDS",
            "PUBLIC"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "StudentProfileVisibility"
        }
    },
    "UserPeoplePage": {
        "type": "object",
        "properties": {
            "data": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/UserPublicPerson"
                }
            },
            "quantity": {
                "type": "integer"
            },
            "total": {
                "type": "integer"
            },
            "links": {
                "$ref": "#/components/schemas/PaginationLinks"
            }
        },
        "required": [
            "data",
            "quantity",
            "total",
            "links"
        ],
        "x-pomi-schema": {
            "kind": "page",
            "publicName": "UserPeoplePage"
        }
    },
    "UserPublicPerson": {
        "type": "object",
        "properties": {
            "publicId": {
                "type": "string",
                "format": "uuid"
            },
            "displayName": {
                "type": "string"
            },
            "avatarMediaId": {
                "type": "string",
                "nullable": true,
                "format": "uuid"
            },
            "bio": {
                "type": "string",
                "nullable": true
            },
            "interests": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "id",
                        "name"
                    ],
                    "additionalProperties": false
                }
            },
            "currentCourses": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/StudentCurrentCourse"
                }
            },
            "program": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "code": {
                        "anyOf": [
                            {
                                "type": "string"
                            },
                            {
                                "type": "number"
                            }
                        ]
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "code",
                    "name"
                ],
                "additionalProperties": false
            },
            "specialization": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "code": {
                        "anyOf": [
                            {
                                "type": "string"
                            },
                            {
                                "type": "number"
                            }
                        ]
                    },
                    "name": {
                        "type": "string"
                    }
                },
                "required": [
                    "code",
                    "name"
                ],
                "additionalProperties": false
            },
            "entryYear": {
                "type": "integer",
                "nullable": true
            }
        },
        "required": [
            "publicId",
            "displayName",
            "avatarMediaId",
            "bio",
            "interests",
            "currentCourses",
            "program",
            "specialization",
            "entryYear"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "UserPublicPerson",
            "identityFields": [
                "publicId"
            ],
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
        }
    },
    "UserFriendship": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "status": {
                "$ref": "#/components/schemas/UserFriendshipStatus"
            },
            "direction": {
                "$ref": "#/components/schemas/UserFriendshipDirection"
            },
            "friend": {
                "$ref": "#/components/schemas/UserPublicPerson"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "acceptedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "status",
            "direction",
            "friend",
            "createdAt",
            "acceptedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "UserFriendship",
            "identityFields": [
                "id"
            ],
            "relations": {
                "friend": {
                    "resource": "studentSocial",
                    "cardinality": "one"
                }
            }
        }
    },
    "UserFriendshipStatus": {
        "type": "string",
        "enum": [
            "PENDING",
            "ACCEPTED"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "UserFriendshipStatus"
        }
    },
    "UserFriendshipDirection": {
        "type": "string",
        "enum": [
            "INCOMING",
            "OUTGOING",
            "NONE"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "UserFriendshipDirection"
        }
    },
    "FeedbackReportAccepted": {
        "type": "object",
        "properties": {
            "createdAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "createdAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "FeedbackReportAccepted"
        }
    },
    "InvalidFeedbackReportProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-feedback-report"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Feedback inválido"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidFeedbackReportProblem"
        }
    },
    "FeedbackRateLimitProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:feedback-rate-limit"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Muitos envios de feedback"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    429
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "retryAfterSeconds": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "retryAfterSeconds"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "FeedbackRateLimitProblem"
        }
    },
    "CreateFeedbackReportBody": {
        "type": "object",
        "properties": {
            "kind": {
                "$ref": "#/components/schemas/FeedbackKind"
            },
            "target": {
                "$ref": "#/components/schemas/FeedbackReportTarget"
            },
            "title": {
                "type": "string",
                "minLength": 5,
                "maxLength": 160
            },
            "description": {
                "type": "string",
                "minLength": 20,
                "maxLength": 5000
            },
            "sourcePath": {
                "type": "string",
                "maxLength": 300,
                "pattern": "^\\/(?:[^?#]*)$"
            }
        },
        "required": [
            "kind",
            "target",
            "title",
            "description"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "CreateFeedbackReportBody"
        }
    },
    "FeedbackKind": {
        "type": "string",
        "enum": [
            "BUG",
            "SUGGESTION",
            "DATA_ISSUE"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "FeedbackKind"
        }
    },
    "FeedbackReportTarget": {
        "oneOf": [
            {
                "$ref": "#/components/schemas/GeneralFeedbackReportTarget"
            },
            {
                "$ref": "#/components/schemas/FeatureFeedbackReportTarget"
            },
            {
                "$ref": "#/components/schemas/AcademicResourceFeedbackReportTarget"
            }
        ],
        "discriminator": {
            "propertyName": "type",
            "mapping": {
                "GENERAL": "#/components/schemas/GeneralFeedbackReportTarget",
                "FEATURE": "#/components/schemas/FeatureFeedbackReportTarget",
                "ACADEMIC_RESOURCE": "#/components/schemas/AcademicResourceFeedbackReportTarget"
            }
        },
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "FeedbackReportTarget"
        }
    },
    "GeneralFeedbackReportTarget": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "GENERAL"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            }
        },
        "required": [
            "type"
        ],
        "x-pomi-schema": {
            "kind": "variant",
            "publicName": "GeneralFeedbackReportTarget"
        }
    },
    "FeatureFeedbackReportTarget": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "FEATURE"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "feature": {
                "$ref": "#/components/schemas/FeedbackFeatureTargetDetails"
            }
        },
        "required": [
            "type",
            "feature"
        ],
        "x-pomi-schema": {
            "kind": "variant",
            "publicName": "FeatureFeedbackReportTarget"
        }
    },
    "FeedbackFeatureTargetDetails": {
        "type": "object",
        "properties": {
            "key": {
                "$ref": "#/components/schemas/FeedbackFeatureKey"
            }
        },
        "required": [
            "key"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "FeedbackFeatureTargetDetails"
        }
    },
    "FeedbackFeatureKey": {
        "type": "string",
        "enum": [
            "home",
            "curriculum-planner",
            "semester-planner",
            "course-situation",
            "agenda",
            "social",
            "academic-data",
            "courses",
            "disciplines",
            "profile",
            "groups",
            "events",
            "tags",
            "exchange",
            "feedback"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "FeedbackFeatureKey"
        }
    },
    "AcademicResourceFeedbackReportTarget": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "ACADEMIC_RESOURCE"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "academicResource": {
                "$ref": "#/components/schemas/FeedbackAcademicResourceTargetDetails"
            }
        },
        "required": [
            "type",
            "academicResource"
        ],
        "x-pomi-schema": {
            "kind": "variant",
            "publicName": "AcademicResourceFeedbackReportTarget"
        }
    },
    "FeedbackAcademicResourceTargetDetails": {
        "type": "object",
        "properties": {
            "type": {
                "$ref": "#/components/schemas/FeedbackAcademicResourceType"
            },
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            }
        },
        "required": [
            "type",
            "id"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "FeedbackAcademicResourceTargetDetails"
        }
    },
    "FeedbackAcademicResourceType": {
        "type": "string",
        "enum": [
            "COURSE",
            "CATALOG_COURSE",
            "CATALOG_PROGRAM",
            "CURRICULUM_SUGGESTION",
            "CLASS",
            "CLASS_SCHEDULE",
            "STUDY_PERIOD",
            "DAILY_MENU",
            "CALENDAR_EVENT"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "FeedbackAcademicResourceType"
        }
    },
    "FeedbackReport": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "kind": {
                "$ref": "#/components/schemas/FeedbackKind"
            },
            "target": {
                "$ref": "#/components/schemas/FeedbackReportTarget"
            },
            "title": {
                "type": "string"
            },
            "description": {
                "type": "string"
            },
            "sourcePath": {
                "type": "string",
                "nullable": true
            },
            "status": {
                "$ref": "#/components/schemas/FeedbackStatus"
            },
            "adminMessage": {
                "type": "string",
                "nullable": true,
                "deprecated": true
            },
            "conversation": {
                "$ref": "#/components/schemas/FeedbackConversationSummary"
            },
            "reporterUserId": {
                "type": "integer",
                "nullable": true
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "kind",
            "target",
            "title",
            "description",
            "sourcePath",
            "status",
            "adminMessage",
            "reporterUserId",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "FeedbackReport",
            "identityFields": [
                "id"
            ]
        }
    },
    "FeedbackStatus": {
        "type": "string",
        "enum": [
            "OPEN",
            "IN_PROGRESS",
            "CLOSED"
        ],
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "FeedbackStatus"
        }
    },
    "FeedbackConversationSummary": {
        "type": "object",
        "properties": {
            "latestMessage": {
                "$ref": "#/components/schemas/NullableFeedbackMessage"
            },
            "pendingMessage": {
                "$ref": "#/components/schemas/NullableFeedbackMessage"
            },
            "pendingAction": {
                "type": "string",
                "nullable": true,
                "enum": [
                    "REPLY",
                    "CONFIRM",
                    null
                ]
            },
            "pendingMessageId": {
                "type": "integer",
                "nullable": true,
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "hasUserReply": {
                "type": "boolean"
            },
            "lastSequence": {
                "type": "integer",
                "minimum": 0
            },
            "userReadThrough": {
                "type": "integer",
                "minimum": 0
            },
            "adminReadThrough": {
                "type": "integer",
                "minimum": 0
            }
        },
        "required": [
            "latestMessage",
            "pendingMessage",
            "pendingAction",
            "pendingMessageId",
            "hasUserReply",
            "lastSequence",
            "userReadThrough",
            "adminReadThrough"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "FeedbackConversationSummary"
        }
    },
    "NullableFeedbackMessage": {
        "type": "object",
        "nullable": true,
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "sequence": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "author": {
                "type": "string",
                "enum": [
                    "USER",
                    "TEAM"
                ]
            },
            "content": {
                "type": "string"
            },
            "requestedAction": {
                "type": "string",
                "nullable": true,
                "enum": [
                    "REPLY",
                    "CONFIRM",
                    null
                ]
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "confirmedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "emailStatus": {
                "type": "string",
                "nullable": true,
                "enum": [
                    "PENDING",
                    "SENT",
                    "FAILED",
                    "NO_RECIPIENT",
                    null
                ]
            }
        },
        "required": [
            "id",
            "sequence",
            "author",
            "content",
            "requestedAction",
            "createdAt",
            "confirmedAt",
            "emailStatus"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "value-object",
            "publicName": "NullableFeedbackMessage"
        }
    },
    "PatchFeedbackReportBody": {
        "type": "object",
        "properties": {
            "status": {
                "$ref": "#/components/schemas/FeedbackStatus"
            },
            "adminMessage": {
                "type": "string",
                "nullable": true,
                "maxLength": 5000,
                "deprecated": true
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "PatchFeedbackReportBody"
        }
    },
    "FeedbackReportDetail": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "kind": {
                "$ref": "#/components/schemas/FeedbackKind"
            },
            "target": {
                "$ref": "#/components/schemas/FeedbackReportTarget"
            },
            "title": {
                "type": "string"
            },
            "description": {
                "type": "string"
            },
            "sourcePath": {
                "type": "string",
                "nullable": true
            },
            "status": {
                "$ref": "#/components/schemas/FeedbackStatus"
            },
            "adminMessage": {
                "type": "string",
                "nullable": true,
                "deprecated": true
            },
            "conversation": {
                "$ref": "#/components/schemas/FeedbackConversationSummary"
            },
            "reporterUserId": {
                "type": "integer",
                "nullable": true
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "kind",
            "target",
            "title",
            "description",
            "sourcePath",
            "status",
            "adminMessage",
            "conversation",
            "reporterUserId",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "FeedbackReportDetail",
            "identityFields": [
                "id"
            ]
        }
    },
    "FeedbackMessage": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "sequence": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "author": {
                "type": "string",
                "enum": [
                    "USER",
                    "TEAM"
                ]
            },
            "content": {
                "type": "string"
            },
            "requestedAction": {
                "type": "string",
                "nullable": true,
                "enum": [
                    "REPLY",
                    "CONFIRM",
                    null
                ]
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "confirmedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "emailStatus": {
                "type": "string",
                "nullable": true,
                "enum": [
                    "PENDING",
                    "SENT",
                    "FAILED",
                    "NO_RECIPIENT",
                    null
                ]
            }
        },
        "required": [
            "id",
            "sequence",
            "author",
            "content",
            "requestedAction",
            "createdAt",
            "confirmedAt",
            "emailStatus"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "FeedbackMessage",
            "identityFields": [
                "id"
            ]
        }
    },
    "Group": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "name": {
                "type": "string"
            },
            "description": {
                "type": "string",
                "nullable": true
            },
            "status": {
                "type": "string",
                "enum": [
                    "ACTIVE",
                    "ARCHIVED"
                ]
            },
            "avatarMediaId": {
                "type": "string",
                "nullable": true,
                "format": "uuid"
            },
            "contacts": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "type": {
                            "type": "string"
                        },
                        "label": {
                            "type": "string",
                            "nullable": true
                        },
                        "value": {
                            "type": "string"
                        },
                        "sortOrder": {
                            "type": "integer"
                        }
                    },
                    "required": [
                        "id",
                        "type",
                        "label",
                        "value",
                        "sortOrder"
                    ],
                    "additionalProperties": false
                }
            },
            "externalLinks": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "label": {
                            "type": "string"
                        },
                        "url": {
                            "type": "string",
                            "format": "uri"
                        },
                        "sortOrder": {
                            "type": "integer"
                        }
                    },
                    "required": [
                        "id",
                        "label",
                        "url",
                        "sortOrder"
                    ],
                    "additionalProperties": false
                }
            },
            "tags": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        },
                        "categoryId": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        }
                    },
                    "required": [
                        "id",
                        "name",
                        "categoryId"
                    ],
                    "additionalProperties": false
                }
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "name",
            "description",
            "status",
            "avatarMediaId",
            "contacts",
            "externalLinks",
            "tags",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "Group",
            "identityFields": [
                "id"
            ]
        }
    },
    "ConflictProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:conflict"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Conflito ao concluir a ação"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    409
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "ConflictProblem"
        }
    },
    "PayloadTooLargeProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:payload-too-large"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Corpo da requisição muito grande"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    413
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "PayloadTooLargeProblem"
        }
    },
    "UnprocessableEntityProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:unprocessable-entity"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Não foi possível concluir a ação"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/ProblemField"
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "UnprocessableEntityProblem"
        }
    },
    "MediaUploadRateLimitProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:media-upload-rate-limit"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Muitos uploads de imagem"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    429
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "retryAfterSeconds": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "retryAfterSeconds"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "MediaUploadRateLimitProblem"
        }
    },
    "PublicGroupMembership": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "displayName": {
                "type": "string"
            },
            "profilePublicId": {
                "type": "string",
                "nullable": true,
                "format": "uuid"
            },
            "avatarMediaId": {
                "type": "string",
                "nullable": true,
                "format": "uuid"
            },
            "joinedAt": {
                "type": "string",
                "format": "date-time"
            },
            "positions": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "title": {
                            "type": "string"
                        },
                        "startedAt": {
                            "type": "string",
                            "nullable": true,
                            "format": "date-time"
                        },
                        "endedAt": {
                            "type": "string",
                            "nullable": true,
                            "format": "date-time"
                        },
                        "sortOrder": {
                            "type": "integer"
                        }
                    },
                    "required": [
                        "id",
                        "title",
                        "startedAt",
                        "endedAt",
                        "sortOrder"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "id",
            "groupId",
            "displayName",
            "profilePublicId",
            "avatarMediaId",
            "joinedAt",
            "positions"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "PublicGroupMembership",
            "identityFields": [
                "id"
            ]
        }
    },
    "OwnGroupMembership": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "joinedAt": {
                "type": "string",
                "format": "date-time"
            },
            "positions": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "title": {
                            "type": "string"
                        },
                        "startedAt": {
                            "type": "string",
                            "nullable": true,
                            "format": "date-time"
                        },
                        "endedAt": {
                            "type": "string",
                            "nullable": true,
                            "format": "date-time"
                        },
                        "sortOrder": {
                            "type": "integer"
                        }
                    },
                    "required": [
                        "id",
                        "title",
                        "startedAt",
                        "endedAt",
                        "sortOrder"
                    ],
                    "additionalProperties": false
                }
            },
            "userId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "isPublic": {
                "type": "boolean"
            },
            "leftAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "roles": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "id",
                        "name"
                    ],
                    "additionalProperties": false
                }
            },
            "permissions": {
                "type": "array",
                "items": {
                    "type": "string",
                    "enum": [
                        "GROUP_EDIT",
                        "GROUP_TAG_MANAGE",
                        "MEMBER_MANAGE",
                        "ROLE_MANAGE",
                        "EVENT_CREATE",
                        "EVENT_EDIT",
                        "EVENT_PUBLISH"
                    ]
                }
            }
        },
        "required": [
            "id",
            "groupId",
            "joinedAt",
            "positions",
            "userId",
            "isPublic",
            "leftAt",
            "roles",
            "permissions"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "OwnGroupMembership",
            "identityFields": [
                "id"
            ]
        }
    },
    "ManagedGroupMembership": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "joinedAt": {
                "type": "string",
                "format": "date-time"
            },
            "positions": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "title": {
                            "type": "string"
                        },
                        "startedAt": {
                            "type": "string",
                            "nullable": true,
                            "format": "date-time"
                        },
                        "endedAt": {
                            "type": "string",
                            "nullable": true,
                            "format": "date-time"
                        },
                        "sortOrder": {
                            "type": "integer"
                        }
                    },
                    "required": [
                        "id",
                        "title",
                        "startedAt",
                        "endedAt",
                        "sortOrder"
                    ],
                    "additionalProperties": false
                }
            },
            "userId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "isPublic": {
                "type": "boolean"
            },
            "leftAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "roles": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "id",
                        "name"
                    ],
                    "additionalProperties": false
                }
            },
            "permissions": {
                "type": "array",
                "items": {
                    "type": "string",
                    "enum": [
                        "GROUP_EDIT",
                        "GROUP_TAG_MANAGE",
                        "MEMBER_MANAGE",
                        "ROLE_MANAGE",
                        "EVENT_CREATE",
                        "EVENT_EDIT",
                        "EVENT_PUBLISH"
                    ]
                }
            },
            "studentName": {
                "type": "string"
            },
            "avatarMediaId": {
                "type": "string",
                "nullable": true,
                "format": "uuid"
            }
        },
        "required": [
            "id",
            "groupId",
            "joinedAt",
            "positions",
            "userId",
            "isPublic",
            "leftAt",
            "roles",
            "permissions",
            "studentName",
            "avatarMediaId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "ManagedGroupMembership",
            "identityFields": [
                "id"
            ]
        }
    },
    "GroupInvitation": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "recipientUserId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "inviterUserId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "status": {
                "type": "string",
                "enum": [
                    "PENDING",
                    "ACCEPTED",
                    "DECLINED",
                    "CANCELLED",
                    "EXPIRED"
                ]
            },
            "expiresAt": {
                "type": "string",
                "format": "date-time"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "respondedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "groupId",
            "recipientUserId",
            "inviterUserId",
            "status",
            "expiresAt",
            "createdAt",
            "respondedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "GroupInvitation",
            "identityFields": [
                "id"
            ]
        }
    },
    "ManagedGroupInvitation": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "recipientUserId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "inviterUserId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "status": {
                "type": "string",
                "enum": [
                    "PENDING",
                    "ACCEPTED",
                    "DECLINED",
                    "CANCELLED",
                    "EXPIRED"
                ]
            },
            "expiresAt": {
                "type": "string",
                "format": "date-time"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "respondedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "recipientName": {
                "type": "string"
            },
            "recipientPublicId": {
                "type": "string",
                "format": "uuid"
            },
            "recipientAvatarMediaId": {
                "type": "string",
                "nullable": true,
                "format": "uuid"
            }
        },
        "required": [
            "id",
            "groupId",
            "recipientUserId",
            "inviterUserId",
            "status",
            "expiresAt",
            "createdAt",
            "respondedAt",
            "recipientName",
            "recipientPublicId",
            "recipientAvatarMediaId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "ManagedGroupInvitation",
            "identityFields": [
                "id"
            ]
        }
    },
    "GroupRole": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "name": {
                "type": "string"
            },
            "permissions": {
                "type": "array",
                "items": {
                    "type": "string"
                }
            }
        },
        "required": [
            "id",
            "groupId",
            "name",
            "permissions"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "GroupRole",
            "identityFields": [
                "id"
            ]
        }
    },
    "GroupEvent": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "name": {
                "type": "string"
            },
            "description": {
                "type": "string"
            },
            "startsAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "endsAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "location": {
                "type": "string",
                "nullable": true
            },
            "tags": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        },
                        "categoryId": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        }
                    },
                    "required": [
                        "id",
                        "name",
                        "categoryId"
                    ],
                    "additionalProperties": false
                }
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "groupId",
            "name",
            "description",
            "startsAt",
            "endsAt",
            "location",
            "tags",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "GroupEvent",
            "identityFields": [
                "id"
            ]
        }
    },
    "ManagedGroupEvent": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "name": {
                "type": "string"
            },
            "description": {
                "type": "string"
            },
            "startsAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "endsAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "location": {
                "type": "string",
                "nullable": true
            },
            "tags": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        },
                        "categoryId": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        }
                    },
                    "required": [
                        "id",
                        "name",
                        "categoryId"
                    ],
                    "additionalProperties": false
                }
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            },
            "status": {
                "type": "string",
                "enum": [
                    "DRAFT",
                    "PUBLISHED",
                    "CANCELLED"
                ]
            }
        },
        "required": [
            "id",
            "groupId",
            "name",
            "description",
            "startsAt",
            "endsAt",
            "location",
            "tags",
            "createdAt",
            "updatedAt",
            "status"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "ManagedGroupEvent",
            "identityFields": [
                "id"
            ]
        }
    },
    "GroupPositionDefinition": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "name": {
                "type": "string"
            },
            "isActive": {
                "type": "boolean"
            },
            "sortOrder": {
                "type": "integer"
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "groupId",
            "name",
            "isActive",
            "sortOrder",
            "createdAt",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "GroupPositionDefinition",
            "identityFields": [
                "id"
            ]
        }
    },
    "GroupPositionOption": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "name": {
                "type": "string"
            },
            "sortOrder": {
                "type": "integer"
            },
            "updatedAt": {
                "type": "string",
                "format": "date-time"
            }
        },
        "required": [
            "id",
            "name",
            "sortOrder",
            "updatedAt"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "GroupPositionOption"
        }
    },
    "GroupPositionDetail": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "title": {
                "type": "string"
            },
            "definitionId": {
                "type": "integer",
                "nullable": true,
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "startedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "endedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "sortOrder": {
                "type": "integer"
            }
        },
        "required": [
            "id",
            "title",
            "definitionId",
            "startedAt",
            "endedAt",
            "sortOrder"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "GroupPositionDetail",
            "identityFields": [
                "id"
            ]
        }
    },
    "GroupPositionChanges": {
        "type": "object",
        "properties": {
            "upserted": {
                "type": "array",
                "items": {
                    "$ref": "#/components/schemas/GroupPositionDetail"
                }
            },
            "removedIds": {
                "type": "array",
                "items": {
                    "type": "integer",
                    "minimum": 0,
                    "exclusiveMinimum": true
                }
            }
        },
        "required": [
            "upserted",
            "removedIds"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "GroupPositionChanges"
        }
    },
    "GroupInvitationLink": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "expiresAt": {
                "type": "string",
                "format": "date-time"
            },
            "revokedAt": {
                "type": "string",
                "nullable": true,
                "format": "date-time"
            },
            "maxUses": {
                "type": "integer",
                "nullable": true,
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "useCount": {
                "type": "integer",
                "minimum": 0
            },
            "availability": {
                "type": "string",
                "enum": [
                    "ACTIVE",
                    "REVOKED",
                    "EXPIRED",
                    "EXHAUSTED",
                    "CREATOR_UNAVAILABLE",
                    "POSITION_UNAVAILABLE",
                    "ROLE_UNAVAILABLE",
                    "GROUP_UNAVAILABLE"
                ]
            },
            "positionPolicy": {
                "$ref": "#/components/schemas/GroupInvitationLinkPositionPolicy"
            },
            "grantsAdministrativeAccess": {
                "type": "boolean"
            },
            "administrativeRoles": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {
                            "type": "integer",
                            "minimum": 0,
                            "exclusiveMinimum": true
                        },
                        "name": {
                            "type": "string"
                        },
                        "permissions": {
                            "type": "array",
                            "items": {
                                "type": "string",
                                "enum": [
                                    "GROUP_EDIT",
                                    "GROUP_TAG_MANAGE",
                                    "MEMBER_MANAGE",
                                    "ROLE_MANAGE",
                                    "EVENT_CREATE",
                                    "EVENT_EDIT",
                                    "EVENT_PUBLISH"
                                ]
                            }
                        }
                    },
                    "required": [
                        "id",
                        "name",
                        "permissions"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "id",
            "groupId",
            "createdAt",
            "expiresAt",
            "revokedAt",
            "maxUses",
            "useCount",
            "availability",
            "positionPolicy",
            "grantsAdministrativeAccess"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "GroupInvitationLink",
            "identityFields": [
                "id"
            ]
        }
    },
    "GroupInvitationLinkPositionPolicy": {
        "type": "object",
        "properties": {
            "defaultPosition": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "id": {
                        "type": "integer",
                        "minimum": 0,
                        "exclusiveMinimum": true
                    },
                    "title": {
                        "type": "string"
                    }
                },
                "required": [
                    "id",
                    "title"
                ],
                "additionalProperties": false
            },
            "required": {
                "type": "boolean"
            },
            "allowSelection": {
                "type": "boolean"
            },
            "allowCustom": {
                "type": "boolean"
            }
        },
        "required": [
            "defaultPosition",
            "required",
            "allowSelection",
            "allowCustom"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "GroupInvitationLinkPositionPolicy"
        }
    },
    "CreatedGroupInvitationLink": {
        "allOf": [
            {
                "$ref": "#/components/schemas/GroupInvitationLink"
            },
            {
                "type": "object",
                "properties": {
                    "token": {
                        "type": "string",
                        "pattern": "^[A-Za-z0-9_-]{43}$"
                    }
                },
                "required": [
                    "token"
                ],
                "additionalProperties": false
            }
        ],
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "CreatedGroupInvitationLink"
        }
    },
    "PublicGroupInvitationLinkPreview": {
        "type": "object",
        "properties": {
            "group": {
                "type": "object",
                "properties": {
                    "id": {
                        "type": "integer",
                        "minimum": 0,
                        "exclusiveMinimum": true
                    },
                    "name": {
                        "type": "string"
                    },
                    "avatarMediaId": {
                        "type": "string",
                        "nullable": true,
                        "format": "uuid"
                    }
                },
                "required": [
                    "id",
                    "name",
                    "avatarMediaId"
                ],
                "additionalProperties": false
            },
            "positionPolicy": {
                "$ref": "#/components/schemas/GroupInvitationLinkPositionPolicy"
            },
            "expiresAt": {
                "type": "string",
                "format": "date-time"
            },
            "grantsAdministrativeAccess": {
                "type": "boolean"
            }
        },
        "required": [
            "group",
            "positionPolicy",
            "expiresAt",
            "grantsAdministrativeAccess"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "PublicGroupInvitationLinkPreview"
        }
    },
    "GroupInvitationLinkConflictProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:group-invitation-link-conflict"
                ]
            },
            "title": {
                "type": "string",
                "enum": [
                    "Não foi possível concluir o ingresso"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    409
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "code": {
                "type": "string",
                "enum": [
                    "LINK_UNAVAILABLE",
                    "LINK_ALREADY_USED",
                    "TERMS_CHANGED",
                    "CONCURRENT_CHANGE",
                    "POSITION_REQUIRED",
                    "POSITION_NOT_ALLOWED"
                ]
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "code"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "GroupInvitationLinkConflictProblem"
        }
    },
    "GroupInvitationLinkPreview": {
        "allOf": [
            {
                "$ref": "#/components/schemas/PublicGroupInvitationLinkPreview"
            },
            {
                "type": "object",
                "properties": {
                    "termsVersion": {
                        "type": "string"
                    },
                    "administrativeRoles": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "id": {
                                    "type": "integer",
                                    "minimum": 0,
                                    "exclusiveMinimum": true
                                },
                                "name": {
                                    "type": "string"
                                },
                                "permissions": {
                                    "type": "array",
                                    "items": {
                                        "type": "string",
                                        "enum": [
                                            "GROUP_EDIT",
                                            "GROUP_TAG_MANAGE",
                                            "MEMBER_MANAGE",
                                            "ROLE_MANAGE",
                                            "EVENT_CREATE",
                                            "EVENT_EDIT",
                                            "EVENT_PUBLISH"
                                        ]
                                    }
                                }
                            },
                            "required": [
                                "id",
                                "name",
                                "permissions"
                            ],
                            "additionalProperties": false
                        }
                    },
                    "positionOptions": {
                        "type": "object",
                        "properties": {
                            "data": {
                                "type": "array",
                                "items": {
                                    "$ref": "#/components/schemas/GroupPositionOption"
                                }
                            },
                            "quantity": {
                                "type": "integer"
                            },
                            "total": {
                                "type": "integer"
                            },
                            "links": {
                                "$ref": "#/components/schemas/PaginationLinks"
                            }
                        },
                        "required": [
                            "data",
                            "quantity",
                            "total",
                            "links"
                        ]
                    }
                },
                "required": [
                    "termsVersion",
                    "administrativeRoles",
                    "positionOptions"
                ],
                "additionalProperties": false
            }
        ],
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "GroupInvitationLinkPreview"
        }
    },
    "GroupInvitationLinkAcceptance": {
        "type": "object",
        "properties": {
            "outcome": {
                "type": "string",
                "enum": [
                    "joined",
                    "already_member",
                    "already_redeemed"
                ]
            },
            "membership": {
                "$ref": "#/components/schemas/OwnGroupMembership"
            }
        },
        "required": [
            "outcome",
            "membership"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "GroupInvitationLinkAcceptance"
        }
    },
    "FollowedGroup": {
        "type": "object",
        "properties": {
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "availability": {
                "type": "string",
                "enum": [
                    "available",
                    "unavailable"
                ]
            },
            "group": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "id": {
                        "type": "integer",
                        "minimum": 0,
                        "exclusiveMinimum": true
                    },
                    "name": {
                        "type": "string"
                    },
                    "avatarMediaId": {
                        "type": "string",
                        "nullable": true
                    }
                },
                "required": [
                    "id",
                    "name",
                    "avatarMediaId"
                ],
                "additionalProperties": false
            }
        },
        "required": [
            "groupId",
            "createdAt",
            "availability",
            "group"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "FollowedGroup"
        }
    },
    "PublicGroupFollowerCount": {
        "type": "object",
        "properties": {
            "groupId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "followerCount": {
                "type": "integer",
                "minimum": 0
            }
        },
        "required": [
            "groupId",
            "followerCount"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "PublicGroupFollowerCount"
        }
    },
    "InterestedGroupEvent": {
        "type": "object",
        "properties": {
            "eventId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "createdAt": {
                "type": "string",
                "format": "date-time"
            },
            "availability": {
                "type": "string",
                "enum": [
                    "published",
                    "cancelled",
                    "unavailable"
                ]
            },
            "event": {
                "type": "object",
                "nullable": true,
                "properties": {
                    "id": {
                        "type": "integer",
                        "minimum": 0,
                        "exclusiveMinimum": true
                    },
                    "name": {
                        "type": "string"
                    },
                    "startsAt": {
                        "type": "string",
                        "nullable": true,
                        "format": "date-time"
                    },
                    "endsAt": {
                        "type": "string",
                        "nullable": true,
                        "format": "date-time"
                    },
                    "location": {
                        "type": "string",
                        "nullable": true
                    },
                    "status": {
                        "type": "string",
                        "enum": [
                            "PUBLISHED",
                            "CANCELLED"
                        ]
                    },
                    "group": {
                        "type": "object",
                        "properties": {
                            "id": {
                                "type": "integer",
                                "minimum": 0,
                                "exclusiveMinimum": true
                            },
                            "name": {
                                "type": "string"
                            },
                            "avatarMediaId": {
                                "type": "string",
                                "nullable": true
                            }
                        },
                        "required": [
                            "id",
                            "name",
                            "avatarMediaId"
                        ],
                        "additionalProperties": false
                    }
                },
                "required": [
                    "id",
                    "name",
                    "startsAt",
                    "endsAt",
                    "location",
                    "status",
                    "group"
                ],
                "additionalProperties": false
            }
        },
        "required": [
            "eventId",
            "createdAt",
            "availability",
            "event"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "InterestedGroupEvent"
        }
    },
    "PublicGroupEventInterestCount": {
        "type": "object",
        "properties": {
            "eventId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "interestCount": {
                "type": "integer",
                "minimum": 0
            }
        },
        "required": [
            "eventId",
            "interestCount"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "projection",
            "publicName": "PublicGroupEventInterestCount"
        }
    },
    "ExchangeNoticeSubscription": {
        "type": "object",
        "properties": {
            "userId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "enabled": {
                "type": "boolean"
            },
            "placeIds": {
                "type": "array",
                "items": {
                    "type": "integer",
                    "minimum": 0,
                    "exclusiveMinimum": true
                }
            }
        },
        "required": [
            "userId",
            "enabled",
            "placeIds"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "ExchangeNoticeSubscription"
        }
    },
    "PatchExchangeNoticeSubscriptionBody": {
        "type": "object",
        "properties": {
            "enabled": {
                "type": "boolean"
            },
            "placeIds": {
                "type": "array",
                "items": {
                    "type": "integer",
                    "minimum": 0,
                    "exclusiveMinimum": true
                }
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "PatchExchangeNoticeSubscriptionBody"
        }
    },
    "Category": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "name": {
                "type": "string",
                "minLength": 1
            }
        },
        "required": [
            "id",
            "name"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "Category",
            "identityFields": [
                "id"
            ]
        }
    },
    "Tag": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "name": {
                "type": "string",
                "minLength": 1
            },
            "categoryId": {
                "type": "integer"
            },
            "parentTagId": {
                "type": "integer",
                "nullable": true
            }
        },
        "required": [
            "id",
            "name",
            "categoryId",
            "parentTagId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "Tag",
            "identityFields": [
                "id"
            ]
        }
    },
    "TagRelatedCourse": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "code": {
                "type": "string",
                "minLength": 1
            },
            "name": {
                "type": "string",
                "minLength": 1
            },
            "credits": {
                "type": "integer",
                "minimum": 0
            }
        },
        "required": [
            "id",
            "code",
            "name",
            "credits"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "TagRelatedCourse",
            "identityFields": [
                "id"
            ]
        }
    },
    "StudentEntity": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer"
            },
            "userId": {
                "type": "integer"
            },
            "ra": {
                "type": "string",
                "nullable": true,
                "pattern": "^\\d{6}$"
            },
            "programId": {
                "type": "integer",
                "nullable": true
            },
            "specializationId": {
                "type": "integer",
                "nullable": true
            },
            "catalogId": {
                "type": "integer",
                "nullable": true
            },
            "entryYear": {
                "type": "integer",
                "nullable": true,
                "minimum": 1900,
                "maximum": 9999
            },
            "languageId": {
                "type": "integer",
                "nullable": true
            }
        },
        "required": [
            "id",
            "userId",
            "ra",
            "programId",
            "specializationId",
            "catalogId",
            "entryYear",
            "languageId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "Student",
            "identityFields": [
                "id"
            ]
        }
    },
    "InvalidStudentProfileProblem": {
        "type": "object",
        "properties": {
            "type": {
                "type": "string",
                "enum": [
                    "urn:pomi:problem:invalid-student-profile"
                ],
                "description": "discriminator enum property added by openapi-typescript"
            },
            "title": {
                "type": "string",
                "enum": [
                    "Perfil de aluno inválido"
                ]
            },
            "status": {
                "type": "number",
                "enum": [
                    422
                ]
            },
            "detail": {
                "type": "string"
            },
            "instance": {
                "type": "string"
            },
            "fields": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "code": {
                            "type": "string"
                        },
                        "path": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            }
                        },
                        "message": {
                            "type": "string"
                        }
                    },
                    "required": [
                        "code",
                        "path",
                        "message"
                    ],
                    "additionalProperties": false
                }
            }
        },
        "required": [
            "type",
            "title",
            "status",
            "detail",
            "fields"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "problem",
            "publicName": "InvalidStudentProfileProblem"
        }
    },
    "CreateStudentBody": {
        "type": "object",
        "properties": {
            "programId": {
                "type": "integer",
                "nullable": true
            },
            "specializationId": {
                "type": "integer",
                "nullable": true
            },
            "catalogId": {
                "type": "integer",
                "nullable": true
            },
            "entryYear": {
                "type": "integer",
                "nullable": true,
                "minimum": 1900,
                "maximum": 9999
            },
            "languageId": {
                "type": "integer",
                "nullable": true
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "CreateStudentBody"
        }
    },
    "PatchStudentBody": {
        "type": "object",
        "properties": {
            "programId": {
                "type": "integer",
                "nullable": true
            },
            "specializationId": {
                "type": "integer",
                "nullable": true
            },
            "catalogId": {
                "type": "integer",
                "nullable": true
            },
            "entryYear": {
                "type": "integer",
                "nullable": true,
                "minimum": 1900,
                "maximum": 9999
            },
            "languageId": {
                "type": "integer",
                "nullable": true
            }
        },
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "input",
            "publicName": "PatchStudentBody"
        }
    },
    "UserInterest": {
        "type": "object",
        "properties": {
            "id": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "name": {
                "type": "string"
            },
            "categoryId": {
                "type": "integer",
                "minimum": 0,
                "exclusiveMinimum": true
            },
            "parentTagId": {
                "type": "integer",
                "nullable": true,
                "minimum": 0,
                "exclusiveMinimum": true
            }
        },
        "required": [
            "id",
            "name",
            "categoryId",
            "parentTagId"
        ],
        "additionalProperties": false,
        "x-pomi-schema": {
            "kind": "entity",
            "publicName": "UserInterest",
            "identityFields": [
                "id"
            ]
        }
    }
} as const

export const enumValues = {
    "CurrentUserEntity.kind": [
        "HUMAN",
        "SERVICE"
    ],
    "UserCapability": [
        "USER_PROFILE_READ",
        "USER_PROFILE_WRITE",
        "USER_HISTORY_READ",
        "USER_HISTORY_WRITE",
        "USER_PLANNING_READ",
        "USER_PLANNING_WRITE",
        "USER_SOCIAL_READ",
        "USER_SOCIAL_WRITE",
        "USER_FEEDBACK_READ",
        "USER_FEEDBACK_WRITE"
    ],
    "AuthIdentityStatus": [
        "ACTIVE",
        "DISABLED"
    ],
    "YearPeriod": [
        "SUMMER",
        "FIRST_SEMESTER",
        "WINTER",
        "SECOND_SEMESTER"
    ],
    "PlanningVisibility": [
        "PRIVATE",
        "FRIENDS",
        "PUBLIC"
    ],
    "PlanningGuide.mode": [
        "NONE",
        "PROGRAM",
        "CUSTOM_CURRICULUM"
    ],
    "DayOfWeek": [
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY"
    ],
    "PlanningGuideInput.mode": [
        "NONE",
        "PROGRAM",
        "CUSTOM_CURRICULUM"
    ],
    "PlanningGuidePatch.mode": [
        "NONE",
        "PROGRAM",
        "CUSTOM_CURRICULUM"
    ],
    "SharedPlanningVisibility": [
        "FRIENDS",
        "PUBLIC"
    ],
    "CourseEvaluationMode": [
        "GRADE_AND_ATTENDANCE",
        "ATTENDANCE",
        "CONCEPT"
    ],
    "StudentCourseAttemptStatus": [
        "ENROLLED",
        "DROPPED",
        "APPROVED",
        "FAILED_BY_GRADE",
        "APPROVED_BY_ATTENDANCE",
        "APPROVED_BY_PROFICIENCY",
        "FAILED_BY_ATTENDANCE",
        "SUFFICIENT",
        "INSUFFICIENT"
    ],
    "AcademicOccurrenceOrigin": [
        "UNKNOWN",
        "REGULAR",
        "PROFICIENCY",
        "CREDIT_TRANSFER"
    ],
    "StudentHistoryImportBody.semesters[].courses[].origin": [
        "UNKNOWN",
        "REGULAR",
        "PROFICIENCY",
        "CREDIT_TRANSFER"
    ],
    "HistoryCourseStatus": [
        "ENROLLED",
        "APPROVED",
        "APPROVED_BY_ATTENDANCE",
        "APPROVED_BY_PROFICIENCY",
        "DROPPED",
        "FAILED_BY_ATTENDANCE",
        "SUFFICIENT",
        "INSUFFICIENT",
        "FAILED_BY_GRADE"
    ],
    "StudentProfileVisibility": [
        "PRIVATE",
        "FRIENDS",
        "PUBLIC"
    ],
    "UserFriendshipStatus": [
        "PENDING",
        "ACCEPTED"
    ],
    "UserFriendshipDirection": [
        "INCOMING",
        "OUTGOING",
        "NONE"
    ],
    "FeedbackKind": [
        "BUG",
        "SUGGESTION",
        "DATA_ISSUE"
    ],
    "FeedbackFeatureKey": [
        "home",
        "curriculum-planner",
        "semester-planner",
        "course-situation",
        "agenda",
        "social",
        "academic-data",
        "courses",
        "disciplines",
        "profile",
        "groups",
        "events",
        "tags",
        "exchange",
        "feedback"
    ],
    "FeedbackAcademicResourceType": [
        "COURSE",
        "CATALOG_COURSE",
        "CATALOG_PROGRAM",
        "CURRICULUM_SUGGESTION",
        "CLASS",
        "CLASS_SCHEDULE",
        "STUDY_PERIOD",
        "DAILY_MENU",
        "CALENDAR_EVENT"
    ],
    "FeedbackStatus": [
        "OPEN",
        "IN_PROGRESS",
        "CLOSED"
    ],
    "FeedbackConversationSummary.pendingAction": [
        "REPLY",
        "CONFIRM",
        null
    ],
    "NullableFeedbackMessage.author": [
        "USER",
        "TEAM"
    ],
    "NullableFeedbackMessage.requestedAction": [
        "REPLY",
        "CONFIRM",
        null
    ],
    "NullableFeedbackMessage.emailStatus": [
        "PENDING",
        "SENT",
        "FAILED",
        "NO_RECIPIENT",
        null
    ],
    "FeedbackMessage.author": [
        "USER",
        "TEAM"
    ],
    "FeedbackMessage.requestedAction": [
        "REPLY",
        "CONFIRM",
        null
    ],
    "FeedbackMessage.emailStatus": [
        "PENDING",
        "SENT",
        "FAILED",
        "NO_RECIPIENT",
        null
    ],
    "Group.status": [
        "ACTIVE",
        "ARCHIVED"
    ],
    "OwnGroupMembership.permissions[]": [
        "GROUP_EDIT",
        "GROUP_TAG_MANAGE",
        "MEMBER_MANAGE",
        "ROLE_MANAGE",
        "EVENT_CREATE",
        "EVENT_EDIT",
        "EVENT_PUBLISH"
    ],
    "ManagedGroupMembership.permissions[]": [
        "GROUP_EDIT",
        "GROUP_TAG_MANAGE",
        "MEMBER_MANAGE",
        "ROLE_MANAGE",
        "EVENT_CREATE",
        "EVENT_EDIT",
        "EVENT_PUBLISH"
    ],
    "GroupInvitation.status": [
        "PENDING",
        "ACCEPTED",
        "DECLINED",
        "CANCELLED",
        "EXPIRED"
    ],
    "ManagedGroupInvitation.status": [
        "PENDING",
        "ACCEPTED",
        "DECLINED",
        "CANCELLED",
        "EXPIRED"
    ],
    "ManagedGroupEvent.status": [
        "DRAFT",
        "PUBLISHED",
        "CANCELLED"
    ],
    "GroupInvitationLink.availability": [
        "ACTIVE",
        "REVOKED",
        "EXPIRED",
        "EXHAUSTED",
        "CREATOR_UNAVAILABLE",
        "POSITION_UNAVAILABLE",
        "ROLE_UNAVAILABLE",
        "GROUP_UNAVAILABLE"
    ],
    "GroupInvitationLink.administrativeRoles[].permissions[]": [
        "GROUP_EDIT",
        "GROUP_TAG_MANAGE",
        "MEMBER_MANAGE",
        "ROLE_MANAGE",
        "EVENT_CREATE",
        "EVENT_EDIT",
        "EVENT_PUBLISH"
    ],
    "GroupInvitationLinkConflictProblem.code": [
        "LINK_UNAVAILABLE",
        "LINK_ALREADY_USED",
        "TERMS_CHANGED",
        "CONCURRENT_CHANGE",
        "POSITION_REQUIRED",
        "POSITION_NOT_ALLOWED"
    ],
    "GroupInvitationLinkPreview.allOf.administrativeRoles[].permissions[]": [
        "GROUP_EDIT",
        "GROUP_TAG_MANAGE",
        "MEMBER_MANAGE",
        "ROLE_MANAGE",
        "EVENT_CREATE",
        "EVENT_EDIT",
        "EVENT_PUBLISH"
    ],
    "GroupInvitationLinkAcceptance.outcome": [
        "joined",
        "already_member",
        "already_redeemed"
    ],
    "FollowedGroup.availability": [
        "available",
        "unavailable"
    ],
    "InterestedGroupEvent.availability": [
        "published",
        "cancelled",
        "unavailable"
    ],
    "InterestedGroupEvent.event.status": [
        "PUBLISHED",
        "CANCELLED"
    ]
} as const

export const queryCapabilities = {
    "acceptGroupInvitation": {
        "parameters": [],
        "filter": null
    },
    "acceptGroupInvitationLink": {
        "parameters": [],
        "filter": null
    },
    "acceptUserFriendship": {
        "parameters": [],
        "filter": null
    },
    "addCourseTag": {
        "parameters": [],
        "filter": null
    },
    "archiveGroup": {
        "parameters": [],
        "filter": null
    },
    "cancelGroupEvent": {
        "parameters": [],
        "filter": null
    },
    "completeWelcome": {
        "parameters": [],
        "filter": null
    },
    "confirmUserFeedbackMessage": {
        "parameters": [],
        "filter": null
    },
    "createAuthIdentity": {
        "parameters": [],
        "filter": null
    },
    "createCategory": {
        "parameters": [],
        "filter": null
    },
    "createCurriculums": {
        "parameters": [],
        "filter": null
    },
    "createFeedbackMessage": {
        "parameters": [],
        "filter": null
    },
    "createFeedbackReport": {
        "parameters": [],
        "filter": null
    },
    "createGroup": {
        "parameters": [],
        "filter": null
    },
    "createGroupEvent": {
        "parameters": [],
        "filter": null
    },
    "createGroupInvitation": {
        "parameters": [],
        "filter": null
    },
    "createGroupInvitationLink": {
        "parameters": [],
        "filter": null
    },
    "createGroupPositionDefinition": {
        "parameters": [],
        "filter": null
    },
    "createGroupRole": {
        "parameters": [],
        "filter": null
    },
    "createPeriodPlans": {
        "parameters": [],
        "filter": null
    },
    "createStudentAbsences": {
        "parameters": [],
        "filter": null
    },
    "createStudentCourseAttempts": {
        "parameters": [],
        "filter": null
    },
    "createStudentHistory": {
        "parameters": [],
        "filter": null
    },
    "createStudents": {
        "parameters": [],
        "filter": null
    },
    "createTag": {
        "parameters": [],
        "filter": null
    },
    "createUserFeedbackMessage": {
        "parameters": [],
        "filter": null
    },
    "createUserFeedbackReport": {
        "parameters": [],
        "filter": null
    },
    "createUserFriendship": {
        "parameters": [],
        "filter": null
    },
    "declineGroupInvitation": {
        "parameters": [],
        "filter": null
    },
    "deleteCategory": {
        "parameters": [],
        "filter": null
    },
    "deleteCurriculums": {
        "parameters": [],
        "filter": null
    },
    "deleteGroupAvatar": {
        "parameters": [],
        "filter": null
    },
    "deleteGroupRole": {
        "parameters": [],
        "filter": null
    },
    "deletePeriodPlans": {
        "parameters": [],
        "filter": null
    },
    "deleteStudentAbsences": {
        "parameters": [],
        "filter": null
    },
    "deleteStudentCourseAttempts": {
        "parameters": [],
        "filter": null
    },
    "deleteStudents": {
        "parameters": [],
        "filter": null
    },
    "deleteTag": {
        "parameters": [],
        "filter": null
    },
    "deleteUserAvatar": {
        "parameters": [],
        "filter": null
    },
    "deleteUserFriendship": {
        "parameters": [],
        "filter": null
    },
    "deleteUserInterest": {
        "parameters": [],
        "filter": null
    },
    "followGroup": {
        "parameters": [],
        "filter": null
    },
    "getCategory": {
        "parameters": [],
        "filter": null
    },
    "getCourseProfessorEvaluationSummary": {
        "parameters": [
            {
                "name": "filter",
                "required": true,
                "description": "Structured evaluation summary filters. Use filter[courseId]=1&filter[professorId]=2.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "courseId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "professorId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "courseId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "professorId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "getCurrentUser": {
        "parameters": [],
        "filter": null
    },
    "getCurriculums": {
        "parameters": [],
        "filter": null
    },
    "getExchangeNoticeSubscription": {
        "parameters": [],
        "filter": null
    },
    "getFeedbackReport": {
        "parameters": [],
        "filter": null
    },
    "getGroup": {
        "parameters": [],
        "filter": null
    },
    "getGroupEvent": {
        "parameters": [],
        "filter": null
    },
    "getImageVariant": {
        "parameters": [],
        "filter": null
    },
    "getPeriodPlans": {
        "parameters": [],
        "filter": null
    },
    "getProfessorEvaluation": {
        "parameters": [],
        "filter": null
    },
    "getPublicGroupEventInterestCounts": {
        "parameters": [
            {
                "name": "filter",
                "required": true,
                "description": "Informe entre 1 e 100 IDs em filter[eventId][in].",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "eventId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "eventId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "getPublicGroupFollowerCounts": {
        "parameters": [
            {
                "name": "filter",
                "required": true,
                "description": "Informe entre 1 e 100 IDs em filter[groupId][in].",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "groupId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "groupId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "getPublicGroupMembership": {
        "parameters": [],
        "filter": null
    },
    "getPublicSharedPeriodPlan": {
        "parameters": [],
        "filter": null
    },
    "getStudentCourseAttempts": {
        "parameters": [],
        "filter": null
    },
    "getStudents": {
        "parameters": [],
        "filter": null
    },
    "getTag": {
        "parameters": [],
        "filter": null
    },
    "getUser": {
        "parameters": [],
        "filter": null
    },
    "getUserEventInterestStates": {
        "parameters": [
            {
                "name": "filter",
                "required": true,
                "description": "Informe entre 1 e 100 IDs em filter[eventId][in].",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "eventId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "eventId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "getUserFeedbackReport": {
        "parameters": [],
        "filter": null
    },
    "getUserGroupFollowStates": {
        "parameters": [
            {
                "name": "filter",
                "required": true,
                "description": "Informe entre 1 e 100 IDs em filter[groupId][in].",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "groupId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "groupId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "getUserGroupMembership": {
        "parameters": [],
        "filter": null
    },
    "getUserPerson": {
        "parameters": [],
        "filter": null
    },
    "getUserPreferences": {
        "parameters": [],
        "filter": null
    },
    "getUserProfile": {
        "parameters": [],
        "filter": null
    },
    "getUserSharedPeriodPlan": {
        "parameters": [],
        "filter": null
    },
    "listAuthIdentities": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "id:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "id",
                "displayName",
                "email",
                "status"
            ],
            "default": "id:asc"
        }
    },
    "listBotGrants": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "createdAt:desc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "createdAt",
                "capability",
                "botDisplayName"
            ],
            "default": "createdAt:desc"
        }
    },
    "listBots": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "displayName:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "displayName"
            ],
            "default": "displayName:asc"
        }
    },
    "listCategories": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "name:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "name"
            ],
            "default": "name:asc"
        }
    },
    "listCourseEvaluationSummaries": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "default": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "default": 20,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Structured course summary filters. Use filter[courseCode]=MC102.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "courseId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "courseCode": {
                            "oneOf": [
                                {
                                    "minLength": 1,
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minLength": 1,
                                            "type": "string"
                                        },
                                        "ne": {
                                            "minLength": 1,
                                            "type": "string"
                                        },
                                        "in": {
                                            "items": {
                                                "minLength": 1,
                                                "type": "string"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "course.code:asc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "courseId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "courseCode"
                    ],
                    "schema": {
                        "minLength": 1,
                        "type": "string"
                    },
                    "operators": [
                        "eq",
                        "ne",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "course.code",
                "course.name",
                "responseCount",
                "wouldTakeAgain",
                "fairness",
                "clarity",
                "difficulty"
            ],
            "default": "course.code:asc"
        }
    },
    "listCourseTags": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "name:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "name",
                "categoryId"
            ],
            "default": "name:asc"
        }
    },
    "listCurriculums": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "isFavorite:desc,updatedAt:desc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "isFavorite",
                "updatedAt",
                "name"
            ],
            "default": "isFavorite:desc,updatedAt:desc"
        }
    },
    "listFeedbackMessages": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "sequence:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "sequence"
            ],
            "default": "sequence:asc"
        }
    },
    "listFeedbackReports": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "createdAt:desc"
                }
            },
            {
                "name": "includeConversation",
                "required": false,
                "description": null,
                "style": null,
                "explode": null,
                "schema": {
                    "type": "string",
                    "enum": [
                        "true",
                        "false"
                    ]
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "createdAt",
                "updatedAt",
                "status",
                "kind",
                "title"
            ],
            "default": "createdAt:desc"
        }
    },
    "listGroupEvents": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Filtre por filter[groupId]=42.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "groupId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "groupId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "listGroupInvitationLinks": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            }
        ],
        "filter": null
    },
    "listGroupInvitations": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Filtre por filter[groupId]=42.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "groupId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "groupId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "listGroupPositionDefinitions": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Filtre por filter[isActive]=false para consultar cargos desativados.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "isActive": {
                            "oneOf": [
                                {
                                    "enum": [
                                        "true",
                                        "false"
                                    ],
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "enum": [
                                                "true",
                                                "false"
                                            ],
                                            "type": "string"
                                        },
                                        "in": {
                                            "items": {
                                                "enum": [
                                                    "true",
                                                    "false"
                                                ],
                                                "type": "string"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "isActive"
                    ],
                    "schema": {
                        "enum": [
                            "true",
                            "false"
                        ],
                        "type": "string"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "listGroupPositionOptions": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            }
        ],
        "filter": null
    },
    "listGroupRoles": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            }
        ],
        "filter": null
    },
    "listGroups": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            }
        ],
        "filter": null
    },
    "listManagedGroupEvents": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            }
        ],
        "filter": null
    },
    "listManagedGroupInvitations": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            }
        ],
        "filter": null
    },
    "listManagedGroupMemberships": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            }
        ],
        "filter": null
    },
    "listManagedGroupPositions": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            }
        ],
        "filter": null
    },
    "listPendingProfessorEvaluations": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": true,
                "description": "Pending evaluation filters. Use filter[year]=2026&filter[yearPeriod]=FIRST_SEMESTER.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "year": {
                            "oneOf": [
                                {
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "type": "integer"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "yearPeriod": {
                            "oneOf": [
                                {
                                    "enum": [
                                        "FIRST_SEMESTER",
                                        "SECOND_SEMESTER"
                                    ],
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "enum": [
                                                "FIRST_SEMESTER",
                                                "SECOND_SEMESTER"
                                            ],
                                            "type": "string"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "courseCode:asc,classCode:asc,professorName:asc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "year"
                    ],
                    "schema": {
                        "type": "integer"
                    },
                    "operators": [
                        "eq"
                    ]
                },
                {
                    "path": [
                        "yearPeriod"
                    ],
                    "schema": {
                        "enum": [
                            "FIRST_SEMESTER",
                            "SECOND_SEMESTER"
                        ],
                        "type": "string"
                    },
                    "operators": [
                        "eq"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "courseCode",
                "courseName",
                "classCode",
                "professorName"
            ],
            "default": "courseCode:asc,classCode:asc,professorName:asc"
        }
    },
    "listPeriodPlans": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "updatedAt:desc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "updatedAt",
                "name",
                "studyPeriodYear",
                "studyPeriodYearPeriod",
                "visibility"
            ],
            "default": "updatedAt:desc"
        }
    },
    "listProfessorEvaluationSummaries": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "default": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "default": 20,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Structured professor summary filters. Use filter[professorId]=1.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "professorId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "professor.name:asc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "professorId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "professor.name",
                "responseCount",
                "wouldTakeAgain",
                "fairness",
                "clarity",
                "difficulty"
            ],
            "default": "professor.name:asc"
        }
    },
    "listPublicGroupMemberships": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Filtre por filter[groupId]=42 ou filter[publicId]=UUID.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "groupId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "publicId": {
                            "oneOf": [
                                {
                                    "format": "uuid",
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "format": "uuid",
                                            "type": "string"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "groupId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "publicId"
                    ],
                    "schema": {
                        "format": "uuid",
                        "type": "string"
                    },
                    "operators": [
                        "eq"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "listPublicSharedPeriodPlans": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 50,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "query",
                "required": false,
                "description": null,
                "style": null,
                "explode": null,
                "schema": {
                    "type": "string",
                    "minLength": 1
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Structured shared planning filters. Use filter[studyPeriodId]=42.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "studyPeriodId": {
                            "oneOf": [
                                {
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "updatedAt:desc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "studyPeriodId"
                    ],
                    "schema": {
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "updatedAt",
                "name",
                "studyPeriodYear"
            ],
            "default": "updatedAt:desc"
        }
    },
    "listStudentCourseAttempts": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Structured course attempt filters. Use filter[status]=APPROVED or filter[courseId]=42.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "status": {
                            "oneOf": [
                                {
                                    "enum": [
                                        "ENROLLED",
                                        "DROPPED",
                                        "APPROVED",
                                        "FAILED_BY_GRADE",
                                        "APPROVED_BY_ATTENDANCE",
                                        "APPROVED_BY_PROFICIENCY",
                                        "FAILED_BY_ATTENDANCE",
                                        "SUFFICIENT",
                                        "INSUFFICIENT"
                                    ],
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "enum": [
                                                "ENROLLED",
                                                "DROPPED",
                                                "APPROVED",
                                                "FAILED_BY_GRADE",
                                                "APPROVED_BY_ATTENDANCE",
                                                "APPROVED_BY_PROFICIENCY",
                                                "FAILED_BY_ATTENDANCE",
                                                "SUFFICIENT",
                                                "INSUFFICIENT"
                                            ],
                                            "type": "string"
                                        },
                                        "in": {
                                            "items": {
                                                "enum": [
                                                    "ENROLLED",
                                                    "DROPPED",
                                                    "APPROVED",
                                                    "FAILED_BY_GRADE",
                                                    "APPROVED_BY_ATTENDANCE",
                                                    "APPROVED_BY_PROFICIENCY",
                                                    "FAILED_BY_ATTENDANCE",
                                                    "SUFFICIENT",
                                                    "INSUFFICIENT"
                                                ],
                                                "type": "string"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "courseId": {
                            "oneOf": [
                                {
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "studyPeriodId": {
                            "oneOf": [
                                {
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "createdAt:desc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "status"
                    ],
                    "schema": {
                        "enum": [
                            "ENROLLED",
                            "DROPPED",
                            "APPROVED",
                            "FAILED_BY_GRADE",
                            "APPROVED_BY_ATTENDANCE",
                            "APPROVED_BY_PROFICIENCY",
                            "FAILED_BY_ATTENDANCE",
                            "SUFFICIENT",
                            "INSUFFICIENT"
                        ],
                        "type": "string"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "courseId"
                    ],
                    "schema": {
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "studyPeriodId"
                    ],
                    "schema": {
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "createdAt",
                "updatedAt",
                "courseCode",
                "status",
                "grade"
            ],
            "default": "createdAt:desc"
        }
    },
    "listStudents": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "id:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "id",
                "ra",
                "entryYear"
            ],
            "default": "id:asc"
        }
    },
    "listTagCourses": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "default": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "default": 20,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "code:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "code",
                "name",
                "credits"
            ],
            "default": "code:asc"
        }
    },
    "listTags": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Structured tag filters. Use filter[categoryId]=1 or filter[courseId]=2.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "categoryId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "parentTagId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "courseId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "name:asc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "categoryId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "parentTagId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "courseId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "name",
                "categoryId"
            ],
            "default": "name:asc"
        }
    },
    "listUserAbsences": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Filtre pelo ID da tentativa usando eq ou in.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "courseAttemptId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "date:desc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "courseAttemptId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "date",
                "courseCode",
                "classCode",
                "start",
                "createdAt"
            ],
            "default": "date:desc"
        }
    },
    "listUserEventInterests": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "period",
                "required": false,
                "description": null,
                "style": null,
                "explode": null,
                "schema": {
                    "type": "string",
                    "enum": [
                        "upcoming",
                        "past",
                        "unavailable"
                    ]
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Filtre por filter[eventId].",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "eventId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "eventId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "listUserFeedbackMessages": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "sequence:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "sequence"
            ],
            "default": "sequence:asc"
        }
    },
    "listUserFeedbackReports": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "createdAt:desc"
                }
            },
            {
                "name": "includeConversation",
                "required": false,
                "description": null,
                "style": null,
                "explode": null,
                "schema": {
                    "type": "string",
                    "enum": [
                        "true",
                        "false"
                    ]
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "createdAt",
                "updatedAt",
                "status",
                "kind",
                "title"
            ],
            "default": "createdAt:desc"
        }
    },
    "listUserFriendships": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Structured friendship filters. Use filter[status]=PENDING or filter[direction]=INCOMING.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "status": {
                            "oneOf": [
                                {
                                    "enum": [
                                        "PENDING",
                                        "ACCEPTED"
                                    ],
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "enum": [
                                                "PENDING",
                                                "ACCEPTED"
                                            ],
                                            "type": "string"
                                        },
                                        "in": {
                                            "items": {
                                                "enum": [
                                                    "PENDING",
                                                    "ACCEPTED"
                                                ],
                                                "type": "string"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        },
                        "direction": {
                            "oneOf": [
                                {
                                    "enum": [
                                        "INCOMING",
                                        "OUTGOING"
                                    ],
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "enum": [
                                                "INCOMING",
                                                "OUTGOING"
                                            ],
                                            "type": "string"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "updatedAt:desc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "status"
                    ],
                    "schema": {
                        "enum": [
                            "PENDING",
                            "ACCEPTED"
                        ],
                        "type": "string"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                },
                {
                    "path": [
                        "direction"
                    ],
                    "schema": {
                        "enum": [
                            "INCOMING",
                            "OUTGOING"
                        ],
                        "type": "string"
                    },
                    "operators": [
                        "eq"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "updatedAt",
                "status"
            ],
            "default": "updatedAt:desc"
        }
    },
    "listUserGroupFollows": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            }
        ],
        "filter": null
    },
    "listUserGroupMemberships": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Filtre por filter[groupId]=42.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "groupId": {
                            "oneOf": [
                                {
                                    "minimum": 1,
                                    "type": "integer"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "minimum": 1,
                                            "type": "integer"
                                        },
                                        "in": {
                                            "items": {
                                                "minimum": 1,
                                                "type": "integer"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "groupId"
                    ],
                    "schema": {
                        "minimum": 1,
                        "type": "integer"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        }
    },
    "listUserGroupPositions": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            }
        ],
        "filter": null
    },
    "listUserInterests": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page, or \"all\" to return every item.",
                "style": null,
                "explode": null,
                "schema": {
                    "anyOf": [
                        {
                            "type": "integer",
                            "minimum": 1
                        },
                        {
                            "type": "string",
                            "enum": [
                                "all"
                            ]
                        }
                    ],
                    "description": "Number of items per page, or \"all\" to return every item."
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "name:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "name"
            ],
            "default": "name:asc"
        }
    },
    "listUserPeople": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 50,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "query",
                "required": false,
                "description": null,
                "style": null,
                "explode": null,
                "schema": {
                    "type": "string",
                    "minLength": 1
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "displayName:asc"
                }
            }
        ],
        "filter": null,
        "sort": {
            "version": 1,
            "fields": [
                "displayName"
            ],
            "default": "displayName:asc"
        }
    },
    "listUserSharedPeriodPlans": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 50,
                    "description": "Number of items per page."
                }
            },
            {
                "name": "filter",
                "required": false,
                "description": "Structured shared planning filters. Use filter[ownerPublicId]=UUID.",
                "style": "deepObject",
                "explode": true,
                "schema": {
                    "additionalProperties": false,
                    "properties": {
                        "ownerPublicId": {
                            "oneOf": [
                                {
                                    "format": "uuid",
                                    "type": "string"
                                },
                                {
                                    "additionalProperties": false,
                                    "properties": {
                                        "eq": {
                                            "format": "uuid",
                                            "type": "string"
                                        },
                                        "in": {
                                            "items": {
                                                "format": "uuid",
                                                "type": "string"
                                            },
                                            "type": "array"
                                        }
                                    },
                                    "type": "object"
                                }
                            ]
                        }
                    },
                    "type": "object"
                }
            },
            {
                "name": "sort",
                "required": false,
                "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                "style": "form",
                "explode": false,
                "schema": {
                    "type": "string",
                    "description": "Ordered comma-separated field:direction terms. Earlier terms have higher priority.",
                    "example": "updatedAt:desc"
                }
            }
        ],
        "filter": {
            "version": 1,
            "fields": [
                {
                    "path": [
                        "ownerPublicId"
                    ],
                    "schema": {
                        "format": "uuid",
                        "type": "string"
                    },
                    "operators": [
                        "eq",
                        "in"
                    ]
                }
            ],
            "constraints": {
                "maxExpressions": 20,
                "maxDepth": 3,
                "maxParameters": 100
            }
        },
        "sort": {
            "version": 1,
            "fields": [
                "updatedAt",
                "name",
                "studyPeriodYear"
            ],
            "default": "updatedAt:desc"
        }
    },
    "markEventInterest": {
        "parameters": [],
        "filter": null
    },
    "markFeedbackRead": {
        "parameters": [],
        "filter": null
    },
    "markUserFeedbackRead": {
        "parameters": [],
        "filter": null
    },
    "previewGroupInvitationLink": {
        "parameters": [
            {
                "name": "page",
                "required": false,
                "description": "Page number. The first page is 1.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "description": "Page number. The first page is 1."
                }
            },
            {
                "name": "pageSize",
                "required": false,
                "description": "Number of items per page.",
                "style": null,
                "explode": null,
                "schema": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Number of items per page."
                }
            }
        ],
        "filter": null
    },
    "previewPublicGroupInvitationLink": {
        "parameters": [],
        "filter": null
    },
    "publishGroupEvent": {
        "parameters": [],
        "filter": null
    },
    "putGroupAvatar": {
        "parameters": [],
        "filter": null
    },
    "putUserAvatar": {
        "parameters": [],
        "filter": null
    },
    "removeCourseTag": {
        "parameters": [],
        "filter": null
    },
    "removeEventInterest": {
        "parameters": [],
        "filter": null
    },
    "replaceBotGrant": {
        "parameters": [],
        "filter": null
    },
    "revokeGroupInvitationLink": {
        "parameters": [],
        "filter": null
    },
    "unfollowGroup": {
        "parameters": [],
        "filter": null
    },
    "unsubscribeExchangeNotices": {
        "parameters": [
            {
                "name": "token",
                "required": true,
                "description": null,
                "style": null,
                "explode": null,
                "schema": {
                    "type": "string",
                    "minLength": 1
                }
            }
        ],
        "filter": null
    },
    "updateAuthIdentity": {
        "parameters": [],
        "filter": null
    },
    "updateCategory": {
        "parameters": [],
        "filter": null
    },
    "updateCurriculums": {
        "parameters": [],
        "filter": null
    },
    "updateExchangeNoticeSubscription": {
        "parameters": [],
        "filter": null
    },
    "updateFeedbackReport": {
        "parameters": [],
        "filter": null
    },
    "updateGroup": {
        "parameters": [],
        "filter": null
    },
    "updateGroupEvent": {
        "parameters": [],
        "filter": null
    },
    "updateGroupPositionDefinition": {
        "parameters": [],
        "filter": null
    },
    "updateGroupRole": {
        "parameters": [],
        "filter": null
    },
    "updateManagedGroupMembership": {
        "parameters": [],
        "filter": null
    },
    "updateManagedGroupPositions": {
        "parameters": [],
        "filter": null
    },
    "updatePeriodPlans": {
        "parameters": [],
        "filter": null
    },
    "updateProfessorEvaluation": {
        "parameters": [],
        "filter": null
    },
    "updateStudentCourseAttempts": {
        "parameters": [],
        "filter": null
    },
    "updateStudents": {
        "parameters": [],
        "filter": null
    },
    "updateTag": {
        "parameters": [],
        "filter": null
    },
    "updateUser": {
        "parameters": [],
        "filter": null
    },
    "updateUserGroupMembership": {
        "parameters": [],
        "filter": null
    },
    "updateUserGroupPositions": {
        "parameters": [],
        "filter": null
    },
    "updateUserInterest": {
        "parameters": [],
        "filter": null
    },
    "updateUserPreferences": {
        "parameters": [],
        "filter": null
    },
    "updateUserProfile": {
        "parameters": [],
        "filter": null
    }
} as const

export type ComponentSchemaName = keyof typeof componentSchemas
export type EnumName = keyof typeof enumValues
