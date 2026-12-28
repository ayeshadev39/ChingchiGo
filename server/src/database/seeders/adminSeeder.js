import bcrypt from 'bcryptjs';
import User from '../../models/User.js';

export const seedAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ where: { role: 'admin' } });
    if (existingAdmin) {
      console.log('✅ Admin account already exists');
      return;
    }

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@chingchigo.pk';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await User.create({
      name: 'ChingchiGo Admin',
      email: adminEmail,
      password: hashedPassword,
      phone: '03001234567',
      role: 'admin',
    });

    console.log(`✅ Admin account created: ${adminEmail} / ${adminPassword}`);
  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
  }
};