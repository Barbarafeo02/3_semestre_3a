const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API BARBEARIA 💈 ',
        description: 'Documentação da API da Barbearia ',
        version: '1.0.0'
    },
    servers: [
        { url: 'http://localhost:3000', description: 'localhost' }
    ],
    tags: [
        { name: 'Usuários', description: 'Operações relacionadas aos usuários' },
        { name: 'Servicos', description: 'Operações relacionadas as servicos' },
        { name: 'Agendamentos', description: 'Operações relacionadas as agendamentos' },

    ],
    paths: {
        "/usuarios": {
            get: {
                tags: ["Usuários"],
                summary: "Listar todos os usuários",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "apllication/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Usuarios' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Usuários'],
                summary: 'Cadastrar novo usuário',
                description: "Recebe nome, email, senha para cadastrar novo usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/usuarios/{id_usuario}": {
            put: {
                tags: ['Usuários'],
                summary: 'Atualizar todos os dados do usuário',
                description: 'Atualiza todos os dados de um usuário existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Usuario" },
                            example: {
                                nome: "Ricardo Santos",
                                email: "ricardo5@sesisp.com",
                                senha: "senhaAtualizada"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário atualizado com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Usuários'],
                summary: 'Remover Usuário',
                description: 'Remove usuário existente pelo ID',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser removido",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Usuário removido com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },

        },
        "/login": {
            post: {
                tags: ['Autenticação'],
                summary: 'Realizar Login',
                description: "Autentica um usuario e retorna id e nome",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                    },
                    400: { description: "Email e senha são obrigatorios" },
                    401: { description: "Credenciais inválidas" },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/Servicos": {
            get: {
                tags: ["Servicos"],
                summary: "Listar todos os servicos",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Servicos' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Servicos'],
                summary: 'Cadastrar nova servico',
                description: "Recebe nome, descricao, cor, icone, tipo e ativo para cadastrar novo servico",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Servicos"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/Servicos/{id_Servicos}": {
            put: {
                tags: ['Servicos'],
                summary: 'Atualizar todos os dados dos servicos ',
                description: 'Atualiza todos os dados de uma servico existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_Servico",
                        in: "path",
                        required: true,
                        description: "ID de servico a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Servicos" },
                            example: {
                                nome: "corte degrade",
                                descricao: "O serviço inclui o ajuste gradual das laterais (do raspado ao volume ideal) e a estilização do topo conforme sua preferência",
                                preco: "R$:40,00"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Servico atualizada com sucesso!"
                    },
                    404: {
                        description: "Servico não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "Servico não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Servicos'],
                summary: 'Desativar Servico',
                description: 'Desativa a servico existente pelo ID',
                parameters: [
                    {
                        name: "id_Servicos",
                        in: "path",
                        required: true,
                        description: "ID da servico a ser desativada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "servico desativado com sucesso!"
                    },
                    404: {
                        description: "servico não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "servico não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },
        },

        "/Agendamento": {
            get: {
                tags: ["Agendamentos"],
                summary: "Cadastrar nova transação",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "apllication/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Agendamento' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Agendamentos'],
                summary: 'Cadastrar agendamento',
                description: "Cadastrar uma nova agendamento",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_agendamento"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "agendamento cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
       
        "/Agendamentos/{id_Agendamentos}": {
            put: {
                tags: ['Agendamentos'],
                summary: 'Atualizar Agendamentos',
                description: 'Atualiza todos os dados dos Agedamentos, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "Agendamentos",
                        in: "path",
                        required: true,
                        description: "ID das Agedamentos a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_agendamentos" },
                            example: {
                                nome: "",
                                id_categoria: "tecnologia",
                                id_cliente: "ia",
                                ativo: "boolean"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "agendamentos atualizada com sucesso!"
                    },
                    404: {
                        description: "agendamentos ",
                        content: {
                            "application/json": {
                                example: { message: "agendamentos não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Agendamentos'],
                summary: 'Remover agendamentos',
                description: 'Remove  agendamentos existente pelo ID',
                parameters: [
                    {
                        name: "id_agendamentos",
                        in: "path",
                        required: true,
                        description: "ID das agendamentos a ser removido",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Agendamentos categoria removida com sucesso!"
                    },
                    404: {
                        description: "Agendamentos não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "Agendamentos não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            }
        },

       
        "/Agendamentos/servico/{id_servico}": {
           
        },
        "/agendamento/cliente/{id_cliente}": {
           
        },
          "/dashboard":{
            get: {
                tags:["Dashboard"],
                summary: "Obtém todos os dados consolidados do Dashboard",
                description: "Retorna o resumo do mês atual, gastos por categoria, maiores despesas",
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "object",
                                    properties: {
                                        Resumo: {
                                            type: "object",
                                            properties: {
                                                faturamento: {type: "number", example: 900},
                                                confirmado: {type: "number", example: 25},
                                                cancelado: {type: "number", example: 5},
                                            }
                                        },
                                        Servicos: {
                                            type: "object",
                                            properties: {
                                                nome: {type: "string", example: "corte social"},
                                                total: {type: "number", example: 50}
                                        }
                                    },
                                        Proximos: {
                                            type: "object",
                                            properties: {
                                               dataAgendamento: {type: "string", example: "02/07"},
                                                nome_cliente: {type: "number", example: "Artur"},
                                                nome_servico: {type: "string", example: "Corte simples"}
                                        }
                                    },
                                        Fidelidade: {
                                            type: "object",
                                            properties: {
                                                nome: {type: "string", example: "Ricardo"},
                                                vezes_frequentou: {type: "number", example: 3},
                                                total_gastos: {type: "number", example: 150}
                                        }
                                    },
                                        
                                    }
                                }
                            }
                        }
                    },
                    500:{
                        description: "Erro interno no servidor"
                    }
                }
            },
        }
    },
    components: {
        schemas: {
            Listar_Usuarios: {
                type: 'object',
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo@email.com" }
                }
            },
            Cadastrar_Usuario: {
                type: 'object',
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" }
                }
            },
            Atualizar_Usuario: {
                type: 'object',
                required: ["nome", "email", "senha"],
                properties: {
                    nome: { type: "string", example: "Nina" },
                    email: { type: "string", example: "nina@email.com" },
                    senha: { type: "string", example: "Senha123" },
                    tipo_acesso: { type: "string", example: "admin" }
                }
            },
            Login_Usuario: {
                type: 'object',
                required: true,
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" },
                    tipo_acesso: { type: "string", example: "admin" }
                }
            },
            Reposta_Login: {
                type: 'object',
                properties: {
                    message: { type: 'string', example: 'Login realizado com sucesso' },
                    usuario: {
                        type: 'object',
                        properties: {
                            id_usuario: { type: "string", example: 1 },
                            nome: { type: "string", example: "Ricardo" },
                        }
                    }
                }
            },
            Listar_Servicos: {
                type: 'object',
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Alimentação" },
                    descricao: { type: "text", example: "tipo alimentação" },
                    cor: { type: "string", example: "#fff" },
                    icone: { type: "string", example: "nomeicone" },
                    tipo: { type: "string", example: "E" }
                }
            },
            Listar_clientes: {
                type: 'object',
                properties: {
                    id_categoria: { type: "integer", example: 1 },
                    id_cliente: { type: "integer", example: 1 },
                    nome: { type: "string", example: "IA" },
                    ativo: { type: "text", example: "S" }
                }
            },
            Listar_agendamento: {
                type: 'object',
                properties: {
                    id_agendamento: { type: "integer", example: 1 },
                    valor: { type: "number", example: 150.00 },
                    descricao: { type: "integer", example: 1 },
                    data_registro: { type: "string", example: "06/04/26" },
                    data_vencimento: { type: "string", example: "16/04/26" },
                    data_pagamento: { type: "string", example: "26/04/26" },
                    tipo: { type: "string", enum: ["E", "S"], example: "E" },
                    nome_categoria: { type: "string", example: "Saúde" },
                    nome_cliente: { type: "string", example: "Consulta médica" }
                }
            },
            Cadastrar_Servicos: {
                type: 'object',
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "cabelo liso" },
                    descricao: { type: "text", example: "tdegrade" },
                    preco: { type: "Number", example: "37.00" }
                }
            },

        }
    }
}
export default documentacao