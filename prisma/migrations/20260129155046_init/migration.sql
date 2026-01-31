-- CreateTable
CREATE TABLE "TB_USER" (
    "user_id" TEXT NOT NULL PRIMARY KEY,
    "user_nm" TEXT NOT NULL,
    "user_pw" TEXT NOT NULL,
    "reg_dt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mod_dt" DATETIME,
    "reg_id" TEXT,
    "mod_id" TEXT
);

-- CreateTable
CREATE TABLE "TB_MONEYBOOK" (
    "mnybk_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" TEXT NOT NULL,
    "mnybk_type" TEXT NOT NULL,
    "mnybk_category" TEXT NOT NULL,
    "mnybk_ctgry_detl" TEXT,
    "mnybk_dt" DATETIME NOT NULL,
    "mnybk_payment" TEXT,
    "mnybk_memo" TEXT,
    "reg_dt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mod_dt" DATETIME,
    CONSTRAINT "TB_MONEYBOOK_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "TB_USER" ("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
