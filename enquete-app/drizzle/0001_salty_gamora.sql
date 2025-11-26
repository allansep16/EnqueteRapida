CREATE TABLE `tbl_votos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`opcao_nome` varchar(100) NOT NULL,
	`total_votos` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tbl_votos_id` PRIMARY KEY(`id`),
	CONSTRAINT `tbl_votos_opcao_nome_unique` UNIQUE(`opcao_nome`)
);
