CREATE TABLE `cadastros` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`cpf` varchar(14) NOT NULL,
	`whatsapp` varchar(20) NOT NULL,
	`endereco` text NOT NULL,
	`comprovante` text,
	`status` enum('pendente','aprovado','rejeitado') NOT NULL DEFAULT 'pendente',
	`motivoRejeicao` text,
	`walletAddress` varchar(42),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cadastros_id` PRIMARY KEY(`id`)
);
