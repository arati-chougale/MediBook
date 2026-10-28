require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
const sampleDoctors = require('./data/sampleDoctors');

const seedDoctors = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.trim() === '') {
    console.error('❌ MONGODB_URI is not set in server/.env file.');
    process.exit(1);
  }

  try {
    console.log('⏳ Connecting to MongoDB Atlas for seeding...');
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log(`✅ Connected to MongoDB Atlas (${conn.connection.host}/${conn.connection.name}).`);

    let insertedCount = 0;
    let updatedCount = 0;

    for (const doc of sampleDoctors) {
      const docData = { ...doc };
      const docId = docData._id;

      // Upsert based on fixed _id or name+specialization to guarantee zero duplicates
      const result = await Doctor.findOneAndUpdate(
        {
          $or: [
            { _id: new mongoose.Types.ObjectId(docId) },
            { name: docData.name, specialization: docData.specialization },
          ],
        },
        {
          $set: {
            name: docData.name,
            specialization: docData.specialization,
            qualifications: docData.qualifications,
            experience: docData.experience,
            consultationFee: docData.consultationFee,
            rating: docData.rating,
            reviewsCount: docData.reviewsCount,
            about: docData.about,
            hospital: docData.hospital,
            location: docData.location,
            availableDays: docData.availableDays,
            availableTimeSlots: docData.availableTimeSlots,
            image: docData.image,
            isFeatured: docData.isFeatured,
            isSample: true,
          },
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
          rawResult: true,
        }
      );

      if (result.lastErrorObject?.updatedExisting) {
        updatedCount++;
      } else {
        insertedCount++;
      }
    }

    const totalCount = await Doctor.countDocuments();
    console.log(`\n🎉 Seeding Completed Successfully!`);
    console.log(`📊 Newly inserted doctors: ${insertedCount}`);
    console.log(`🔄 Updated existing doctors: ${updatedCount}`);
    console.log(`📋 Total doctors currently in MongoDB: ${totalCount}`);

    const doctorsInDb = await Doctor.find({}).sort({ specialization: 1, name: 1 });
    console.log('\nVerified Doctors in MongoDB:');
    doctorsInDb.forEach((d, idx) => {
      console.log(`  ${idx + 1}. [${d.specialization}] ${d.name} ($${d.consultationFee}/visit, ${d.experience} yrs exp)`);
    });

    await mongoose.disconnect();
    console.log('\n✅ Database connection safely closed.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during doctor seeding:', error.message);
    process.exit(1);
  }
};

seedDoctors();
