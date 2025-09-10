-- CreateTable
CREATE TABLE `BovUser` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(191) NOT NULL,
    `prenom` VARCHAR(191) NOT NULL,
    `login` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `BovUser_login_key`(`login`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BovTache` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nom` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NOT NULL,
    `status` ENUM('EN_COURS', 'TERMINEE') NOT NULL DEFAULT 'EN_COURS',
    `user_id` INTEGER NOT NULL,
    `delegue_id` INTEGER NULL,
    `imageUrl` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `BovTache` ADD CONSTRAINT `BovTache_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `BovUser`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BovTache` ADD CONSTRAINT `BovTache_delegue_id_fkey` FOREIGN KEY (`delegue_id`) REFERENCES `BovUser`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
