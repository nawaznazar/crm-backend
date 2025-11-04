require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../app/models/user.model');
const Customer = require('../app/models/customer.model');
const Case = require('../app/models/case.model');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected');

    await Promise.all([User.deleteMany({}), Customer.deleteMany({}), Case.deleteMany({})]);

    const admin = await User.create({
      username: 'admin',
      passwordHash: await bcrypt.hash('secret123', 12),
      role: 'admin'
    });

    const customer = await Customer.create({
      name: 'ACME Water',
      contactInfo: { email: 'ops@acme.com', phone: '+974-5555-1234' },
      status: 'active'
    });

    const kase = await Case.create({
      customer: customer._id,
      assignedTo: admin._id,
      title: 'Delivery scheduling',
      description: 'Align weekly drop schedule',
      priority: 'medium',
      status: 'open'
    });

    console.log({ admin: admin.username, customer: customer.name, case: kase.title });
    await mongoose.disconnect();
    console.log('Done');
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
