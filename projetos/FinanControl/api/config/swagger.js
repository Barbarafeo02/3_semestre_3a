const documentacao = {
    openapi: '3.0.3',
    info:{
        title: 'API FinanControl',
        description: 'Documentação da API do Sistema FinanControl',
        version: '1.0.0'
    },
    servers: [
        {url: 'http://localhost:3000', description: 'localhost'},
        {url: 'https://api-gamma-eight-66.vercel.app', description: 'vercel'}
    ],
    tags: [
        {name: 'Usuários', description: 'Operações relacionadas aos usuários'},
        {name: 'Categorias', description: 'Operações relacionadas as categorias'},
        {name: 'Subcategorias', description: 'Operações relacionadas as subcategorias'},
        {name: 'Transações', description: 'Operações relacionadas as transações'}
    ],
    paths: {
        "/usuarios": {
            get: {
                tags:["Usuários"],
                summary: "Listar todos os usuários",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "apllication/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Usuarios'}
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags:['Usuários'],
                summary: 'Cadastrar novo usuário',
                description: "Recebe nome, email, senha para cadastrar novo usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json":{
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
        "/usuarios/{id_usuario}":{
            put: {
                tags: ['Usuários'],
                summary: 'Atualizar todos os dados do usuário',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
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
                    content:{
                        "application/json":{
                            schema: {$ref: "#/components/schemas/Atualizar_Usuario"},
                            example: {
                                nome: "Ricardo Santos",
                                email:"ricardo5@sesisp.com",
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
                            "application/json":{
                                example: {message: "Usuário não encontrado"}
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
                summary: 'Desativar Usuário',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Desativa usuário existente pelo ID',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser desativado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Usuário desativado com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json":{
                                example: {message: "Usuário não encontrado"}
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
                tags:['Autenticação'],
                summary: 'Realizar Login',
                description: "Autentica um usuario e retorna id e nome",
                requestBody: {
                    required: true,
                    content: {
                        "application/json":{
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
                        "application/json":{
                            schema: {
                                $ref: "#/components/schemas/Resposta_Login"
                            }
                        }
                    }
                    },
                    400: {description: "Email e senha são obrigatorios"},
                    401: {description: "Credenciais inválidas"},
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },


        "/categorias":{
            get: {
                tags:["Categorias"],
                summary: "Listar todos as categorias",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Categorias'}
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags:['Categorias'],
                summary: 'Cadastrar nova categoria',
                description: "Recebe nome, descricao, cor, icone, tipo e ativo para cadastrar nova categoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json":{
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Categorias"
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
        "/categorias/{id_categoria}":{
            put: {
                tags: ['Categorias'],
                summary: 'Atualizar todos os dados das categorias',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Atualiza todos os dados de uma categoria existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "ID da categoria a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content:{
                        "application/json":{
                            schema: {$ref: "#/components/schemas/Atualizar_Categorias"},
                            example: {
                                nome: "Saúde",
                                descricao:"Consulta médica com urgência",
                                cor: "Vermelho",
                                icone: "⛑️",
                                tipo: "E",
                                ativo: true
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Categoria atualizada com sucesso!"
                    },
                    404: {
                        description: "Categoria não encontrada",
                        content: {
                            "application/json":{
                                example: {message: "Categoria não encontrada"}
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                   
                }

            },
            delete: {
                tags: ['Categorias'],
                summary: 'Desativar Categoria',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Desativa a categoria existente pelo ID',
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "ID da categoria a ser desativada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Categoria desativada com sucesso!"
                    },
                    404: {
                        description: "Categoria não encontrada",
                        content: {
                            "application/json":{
                                example: {message: "Categoria não encontrada"}
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                   
                }
            },
        },

        "/subcategorias":{
            get: {
                tags:["Subcategorias"],
                summary: "Listar todos as subcategorias",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Subcategorias'}
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags:['Subcategorias'],
                summary: 'Cadastrar nova subcategoria',
                description: "Recebe nome, ativo, id_categoria para cadastrar nova subcategoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json":{
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Subcategorias"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Subcategoria cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/subcategorias/{id_subcategoria}":{
            put: {
                tags: ['Subcategorias'],
                summary: 'Atualizar todos os dados das subcategorias',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Atualiza todos os dados de uma subcategoria existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content:{
                        "application/json":{
                            schema: {$ref: "#/components/schemas/Atualizar_Subcategorias"},
                            example: {
                                nome: "Consulta",
                                descricao:"Consulta médica com urgência",
                                ativo: true,
                                id_categoria: 1
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Subcategoria atualizada com sucesso!"
                    },
                    404: {
                        description: "Subcategoria não encontrada",
                        content: {
                            "application/json":{
                                example: {message: "Subcategoria não encontrada"}
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                   
                }

            },
            delete: {
                tags: ['Subcategorias'],
                summary: 'Desativar Subcategoria',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Desativa a subcategoria existente pelo ID',
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser desativada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Subcategoria desativada com sucesso!"
                    },
                    404: {
                        description: "Subcategoria não encontrada",
                        content: {
                            "application/json":{
                                example: {message: "Subcategoria não encontrada"}
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                   
                }
            },
        },


        "/transacoes":{
            get: {
                tags:["Transações"],
                summary: "Listar todos as transações",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Transacoes'}
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags:['Transações'],
                summary: 'Cadastrar nova transação',
                description: "Recebe valor, descricao, data_registro, data_vencimento, data_pagamento, tipo, id_subcategoria e id_categoria para cadastrar nova transação",
                requestBody: {
                    required: true,
                    content: {
                        "application/json":{
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Transacoes"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Transação cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/transacoes/{id_transacao}":{
            put: {
                tags: ['Transações'],
                summary: 'Atualizar todos os dados das transações',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Atualiza todos os dados de uma transação existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_transacao",
                        in: "path",
                        required: true,
                        description: "ID da transação a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content:{
                        "application/json":{
                            schema: {$ref: "#/components/schemas/Atualizar_Transacoes"},
                            example: {
                                valor: 150.00,
                                descricao: "Consulta Médica",
                                data_registro: "06/04/2026",
                                data_vencimento: "16/04/2026",
                                data_pagamento: "20/04/2026",
                                tipo: "E",
                                nome_categoria: "Saúde",
                                nome_subcategoria: "Consulta Médica"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Subcategoria atualizada com sucesso!"
                    },
                    404: {
                        description: "Subcategoria não encontrada",
                        content: {
                            "application/json":{
                                example: {message: "Subcategoria não encontrada"}
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                   
                }

            },
            delete: {
                tags: ['Transações'],
                summary: 'Remover Transação',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Remove a transação existente pelo ID',
                parameters: [
                    {
                        name: "id_transacao",
                        in: "path",
                        required: true,
                        description: "ID da transacao a ser removida",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Transação removida com sucesso!"
                    },
                    404: {
                        description: "Transação não encontrada",
                        content: {
                            "application/json":{
                                example: {message: "Transação não encontrada"}
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                   
                }
            }
        },
        "/transacoes/tipo/{tipo}":{
            get: {
                tags:["Transações"],
                summary: "Listar transações por tipo (Entrada ou Saída)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "tipo",
                        in: "path",
                        required: true,
                        description: "Tipo transação (E = Entrada | S = Saída)",
                        schema: {
                            type: 'string',
                            enum:["E", "S"],
                            example: "S"
                        }
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Transacoes'}
                                }
                            }
                        }
                    }
                }
            },
        },
        "/transacoes/categoria/{id_categoria}":{
            get: {
                tags:["Transações"],
                summary: "Listar transações por categoria",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "Busca por o ID da categoria",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Transacoes'}
                                }
                            }
                        }
                    }
                }
            },
        },
        "/transacoes/subcategoria/{id_subcategoria}":{
            get: {
                tags:["Transações"],
                summary: "Listar transações por subcategoria",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "Busca por o ID da subcategoria",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Transacoes'}
                                }
                            }
                        }
                    }
                }
            },
        },
        "/transacoes/periodo":{
            get: {
                tags:["Transações"],
                summary: "Listar todos as transações",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters:[
                    {
                        name: "inicio",
                        in: "query",
                        required: true,
                        description: "Data de início do período",
                        schemas: {type: "string", example: "01/02/2026"}
                    },
                    {
                        name: "fim",
                        in: "query",
                        required: true,
                        description: "Data final do período",
                        schemas: {type: "string", example: "13/02/2026"}
                    }
                ],
                responses: {
                    200:{
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json":{
                                schema:{
                                    type: "array",
                                    items: {$ref: '#/components/schemas/Listar_Transacoes'}
                                }
                            }
                        }
                    }
                }
            },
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
                                        resumoMesAtual: {
                                            type: "object",
                                            properties: {
                                                entradas: {type: "number", example: 500},
                                                saidas: {type: "number", example: 259},
                                                saldo: {type: "number", example: 241},
                                            }
                                        },
                                        gastosCategorias: {
                                            type: "object",
                                            properties: {
                                                nome: {type: "string", example: "Alimentação"},
                                                total: {type: "number", example: 500}
                                        }
                                    },
                                        resumoMaioresGastos: {
                                            type: "object",
                                            properties: {
                                                descricao: {type: "string", example: "Aluguel"},
                                                valor: {type: "number", example: 1500.00},
                                                data: {type: "string", example: "10/052026"}
                                        }
                                    },
                                        resumoUltimasTransacoes: {
                                            type: "object",
                                            properties: {
                                                descricao: {type: "string", example: "Aluguel"},
                                                valor: {type: "number", example: 1500.00},
                                                data: {type: "string", example: "10/052026"}
                                        }
                                    },
                                        resumoEvolucao: {
                                            type: "object",
                                            properties: {
                                                mes: {type: "string", example: "05/2025"},
                                                entradas: {type: "number", example: 1500.00},
                                                saidas: {type: "string", example: 2000}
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
    components:{
        securitySchemes: {
            bearerAuth:{
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Insira o token JWT obtido no login'
            }
        },
        schemas:{
            Listar_Usuarios:{
                type: 'object',
                properties: {
                    id: {type: "integer", example: 1},
                    nome: {type: "string", example: "Ricardo"},
                    email: {type: "string", example: "ricardo@email.com"}
                }
            },
            Cadastrar_Usuario: {
                type: 'object',
                properties: {
                    nome: {type: "string", example: "Ricardo"},
                    email: {type: "string", example: "ricardo2@email.com"},
                    senha: {type: "string", example: "Senha123"}
                }
            },
            Atualizar_Usuario: {
                type: 'object',
                required: ["nome", "email", "senha"],
                properties: {
                    nome: {type: "string", example: "Nina"},
                    email: {type: "string", example: "nina@email.com"},
                    senha: {type: "string", example: "Senha123"}
                }
            },
            Login_Usuario : {
                type: 'object',
                required: true,
                properties: {
                    nome: {type: "string", example: "Ricardo"},
                    email: {type: "string", example: "ricardo2@email.com"},
                    senha: {type: "string", example: "Senha123"}
                }
            },
            Reposta_Login : {
                type: 'object',
                properties:{
                message: {type: 'string', example: 'Login realizado com sucesso'},
                token: {
                    type: 'string',
                    description: 'Token JWT gerado',
                    example: 'djfhwejfeuiwgfruejfwue'
                },
                usuario: {
                    type: 'object',
                    properties: {
                    id_usuario: {type: "string", example: 1},    
                    nome: {type: "string", example: "Ricardo"},
                }
                }    
                }
            },

            Listar_Categorias:{
                type: 'object',
                properties: {
                    nome: {type: "string", example: "Saúde"},
                    descricao: {type: "string", example: "Consulta Médica com urgência"},
                    cor: {type: "string", example: "Vermelho"},
                    icone: {type: "string", example: "⛑️"},
                    tipo: {type: "string", example: "E"},
                    ativo: {type: "boolean", example: true}
                }
            },
            Cadastrar_Categorias: {
                type: 'object',
                properties: {
                    nome: {type: "string", example: "Saúde"},
                    descricao: {type: "string", example: "Consulta Médica com urgência"},
                    cor: {type: "string", example: "Vermelho"},
                    icone: {type: "string", example: "⛑️"},
                    tipo: {type: "string", example: "E"},
                    ativo: {type: "boolean", example: true}
                }
            },
            Atualizar_Categorias: {
                type: 'object',
                required: ["nome", "descricao", "cor", "icone", "tipo", "ativo"],
                properties: {
                    nome: {type: "string", example: "Saúde"},
                    descricao: {type: "string", example: "Consulta Médica com urgência"},
                    cor: {type: "string", example: "Vermelho"},
                    icone: {type: "string", example: "⛑️"},
                    tipo: {type: "string", example: "E"},
                    ativo: {type: "boolean", example: true}
                }
            },

            Listar_Subcategorias:{
                type: 'object',
                properties: {
                    id_subcategoria: {type: "integer", example: 1},
                    nome: {type: "string", example: "Saúde"},
                    descricao: {type: "string", example: "Consulta Médica com urgência"},
                    ativo: {type: "boolean", example: true},
                    id_categoria: {type: "integer", example: 1}
                }
            },
            Cadastrar_Subcategorias: {
                type: 'object',
                properties: {
                    id_subcategoria: {type: "integer", example: 1},
                    nome: {type: "string", example: "Saúde"},
                    descricao: {type: "string", example: "Consulta Médica com urgência"},
                    ativo: {type: "boolean", example: true},
                    id_categoria: {type: "integer", example: 1}
                }
            },
            Atualizar_Subcategorias: {
                type: 'object',
                required: ["nome", "descricao", "cor", "icone", "tipo", "ativo"],
                properties: {
                    nome: {type: "string", example: "Saúde"},
                    descricao: {type: "string", example: "Consulta Médica com urgência"},
                    ativo: {type: "boolean", example: true},
                    id_categoria: {type: "integer", example: 1}
                }
            },


            Listar_Transacoes : {
                type: 'object',
                properties: {
                    id_transacao: {type: "integer", example: 1},
                    valor: {type: "number", example: 150.00},
                    descricao: {type: "string", example: "Consulta Médica"},
                    data_registro: {type: "string", example: "06/04/2026"},
                    data_vencimento: {type: "string", example: "16/04/2026"},
                    data_pagamento: {type: "string", example: "20/04/2026"},
                    tipo: {type: "string", enum:["E", "S"], example: "E"},
                    id_categoria: {type: "integer", example: 1},
                    id_subcategoria: {type: "integer", example: 2}
                }
            },
            Cadastrar_Transacoes : {
                type: 'object',
                properties: {
                    id_transacao: {type: "integer", example: 1},
                    valor: {type: "number", example: 150.00},
                    descricao: {type: "string", example: "Consulta Médica"},
                    data_registro: {type: "string", example: "06/04/2026"},
                    data_vencimento: {type: "string", example: "16/04/2026"},
                    data_pagamento: {type: "string", example: "20/04/2026"},
                    tipo: {type: "string", enum:["E", "S"], example: "E"},
                    id_categoria: {type: "integer", example: 2},
                    id_subcategoria: {type: "integer", example: 1}
                }
            },
            Atualizar_Transacoes: {
                type: 'object',
                required: ["valor", "descricao", "data_registro", "data_vencimento", "data_pagamento", "tipo", "nome_subcategoria", "nome_categoria"],
                properties: {
                    id_transacao: {type: "integer", example: 1},
                    valor: {type: "number", example: 150.00},
                    descricao: {type: "string", example: "Consulta Médica"},
                    data_registro: {type: "string", example: "06/04/2026"},
                    data_vencimento: {type: "string", example: "16/04/2026"},
                    data_pagamento: {type: "string", example: "20/04/2026"},
                    tipo: {type: "string", enum:["E", "S"], example: "E"},
                    nome_categoria: {type: "string", example: "Saúde"},
                    nome_subcategoria: {type: "string", example: "Consulta Médica"}
                }
            },
        }
    }
}
export default documentacao

