CREATE TABLE QUESTOES(
    id_questao SERIAL PRIMARY KEY,
	foto VARCHAR(255),
	opcao1 VARCHAR(50),
	opcao2 VARCHAR(50),
	opcao3 VARCHAR(50),
	opcao4 VARCHAR(50),
	resposta VARCHAR(50)
)

INSERT INTO QUESTOES(id_questao, foto, opcao1, opcao2 ,opcao3 ,opcao4 , resposta)
VALUES(1,'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Flag_of_Mexico.png/1280px-Flag_of_Mexico.png', 'Espanha', 'Brasil', 'México', 'Inglaterra','México'),
VALUES(2,'https://static.todamateria.com.br/upload/ba/nd/bandeiradochile-cke.jpg', 'Marrocos', 'Chile', 'França', 'Reino Unido','Chile'),
VALUES(3,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRooNGz58LbuK2QPjGbDmohR4OUJ4CULfn-mA&s' 'Argentina', 'Rússia', 'EUA', 'Argentina')