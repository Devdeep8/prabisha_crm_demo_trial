import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const db = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create demo organization
  const organization = await db.organization.create({
    data: {
      name: 'Demo Company',
      domain: 'demo-company.com',
      theme: 'light'
    }
  })

  console.log(`✅ Created organization: ${organization.name}`)

  // Create demo users
  const directorPassword = await bcrypt.hash('director123', 10)
  const adminPassword = await bcrypt.hash('admin123', 10)
  const memberPassword = await bcrypt.hash('member123', 10)

  const director = await db.user.create({
    data: {
      name: 'John Director',
      email: 'director@demo.com',
      passwordHash: directorPassword,
      role: 'DIRECTOR',
      organizationId: organization.id
    }
  })

  const admin = await db.user.create({
    data: {
      name: 'Sarah Admin',
      email: 'admin@demo.com',
      passwordHash: adminPassword,
      role: 'ADMIN',
      organizationId: organization.id
    }
  })

  const member = await db.user.create({
    data: {
      name: 'Mike Member',
      email: 'member@demo.com',
      passwordHash: memberPassword,
      role: 'MEMBER',
      organizationId: organization.id
    }
  })

  console.log(`✅ Created 3 demo users`)

  // Create demo clients
  const clients = await Promise.all([
    db.client.create({
      data: {
        name: 'Acme Corporation',
        email: 'contact@acme.com',
        phone: '+1-555-0101',
        company: 'Acme Corporation',
        status: 'ACTIVE',
        value: 50000,
        notes: 'Large enterprise client with ongoing projects.',
        organizationId: organization.id,
        createdBy: director.id
      }
    }),
    db.client.create({
      data: {
        name: 'Tech Startup Inc',
        email: 'hello@techstartup.com',
        phone: '+1-555-0102',
        company: 'Tech Startup Inc',
        status: 'LEAD',
        value: 25000,
        notes: 'Interested in our premium package.',
        organizationId: organization.id,
        createdBy: admin.id
      }
    }),
    db.client.create({
      data: {
        name: 'Global Retail',
        email: 'partnerships@globalretail.com',
        phone: '+1-555-0103',
        company: 'Global Retail',
        status: 'PROSPECT',
        value: 75000,
        notes: 'Potential major client, still in discovery phase.',
        organizationId: organization.id,
        createdBy: member.id
      }
    }),
    db.client.create({
      data: {
        name: 'Local Business',
        email: 'owner@localbusiness.com',
        phone: '+1-555-0104',
        company: 'Local Business LLC',
        status: 'CHURNED',
        value: 5000,
        notes: 'Small client that discontinued service.',
        organizationId: organization.id,
        createdBy: director.id
      }
    })
  ])

  console.log(`✅ Created ${clients.length} demo clients`)

  // Create demo products
  const products = await Promise.all([
    db.internalProduct.create({
      data: {
        name: 'Basic CRM Package',
        description: 'Essential CRM features for small teams',
        price: 99,
        category: 'CRM',
        organizationId: organization.id
      }
    }),
    db.internalProduct.create({
      data: {
        name: 'Advanced Analytics',
        description: 'Deep insights and reporting capabilities',
        price: 299,
        category: 'Analytics',
        organizationId: organization.id
      }
    }),
    db.internalProduct.create({
      data: {
        name: 'Custom Integration',
        description: 'Tailored integration solutions',
        price: 1999,
        category: 'Services',
        organizationId: organization.id
      }
    })
  ])

  console.log(`✅ Created ${products.length} demo products`)

  // Create demo updates
  const updates = await Promise.all([
    db.update.create({
      data: {
        title: 'Welcome to the team!',
        content: 'We are excited to have everyone on board. Let\'s make this quarter amazing!',
        type: 'GENERAL',
        organizationId: organization.id,
        authorId: director.id
      }
    }),
    db.update.create({
      data: {
        title: 'New Client Win: Acme Corporation',
        content: 'After months of negotiation, we\'ve landed Acme Corporation as a new client. This is our biggest deal this quarter!',
        type: 'CLIENT_WIN',
        organizationId: organization.id,
        authorId: admin.id,
        clientId: clients[0].id
      }
    }),
    db.update.create({
      data: {
        title: 'Product Launch: Advanced Analytics',
        content: 'Our new Advanced Analytics module is now live. Early feedback has been overwhelmingly positive!',
        type: 'PRODUCT_LAUNCH',
        organizationId: organization.id,
        authorId: member.id
      }
    }),
    db.update.create({
      data: {
        title: 'Q3 Milestone Achieved',
        content: 'We\'ve successfully hit our Q3 revenue target. Great work everyone!',
        type: 'MILESTONE',
        organizationId: organization.id,
        authorId: director.id
      }
    })
  ])

  console.log(`✅ Created ${updates.length} demo updates`)

  console.log('\n🎉 Database seeding completed!')
  console.log('\n📋 Demo Accounts:')
  console.log('Director: director@demo.com / director123')
  console.log('Admin: admin@demo.com / admin123')
  console.log('Member: member@demo.com / member123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })