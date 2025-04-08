-- CreateTable
CREATE TABLE "Employee" (
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "firstName" TEXT,
    "lastName" TEXT,
    "role" TEXT,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("username")
);

-- CreateTable
CREATE TABLE "ServiceRequest" (
    "id" SERIAL NOT NULL,
    "locationName" TEXT,
    "otherLocationName" TEXT,
    "expectedTime" TIMESTAMP(3),
    "isFulfilled" BOOLEAN,
    "createdTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "username" TEXT,

    CONSTRAINT "ServiceRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MedicalEquipment" (
    "request_id" INTEGER NOT NULL,
    "equipment" TEXT NOT NULL,

    CONSTRAINT "MedicalEquipment_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "HospitalLocation" (
    "department" TEXT,
    "name" TEXT NOT NULL,
    "floor" INTEGER NOT NULL,
    "building" TEXT NOT NULL,
    "side" TEXT,

    CONSTRAINT "HospitalLocation_pkey" PRIMARY KEY ("name")
);

-- AddForeignKey
ALTER TABLE "ServiceRequest" ADD CONSTRAINT "ServiceRequest_locationName_fkey" FOREIGN KEY ("locationName") REFERENCES "HospitalLocation"("name") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceRequest" ADD CONSTRAINT "ServiceRequest_username_fkey" FOREIGN KEY ("username") REFERENCES "Employee"("username") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalEquipment" ADD CONSTRAINT "MedicalEquipment_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "ServiceRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
