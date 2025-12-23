import { db } from '@/lib/db'
import type { Client, Prisma } from '@prisma/client'

export interface CreateClientData {
  name: string
  email?: string
  phone?: string
  company?: string
  status?: string
  value?: number
  notes?: string
}

export interface UpdateClientData extends Partial<CreateClientData> {
  id: string
}

class ClientService {
  async getClients(organizationId: string): Promise<Client[]> {
    return await db.client.findMany({
      where: { organizationId },
      include: {
        creator: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }

  async getClient(id: string, organizationId: string): Promise<Client | null> {
    return await db.client.findFirst({
      where: { id, organizationId },
      include: {
        creator: {
          select: { id: true, name: true, email: true }
        },
        updates: {
          include: {
            author: {
              select: { id: true, name: true }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    })
  }

  async createClient(data: CreateClientData, organizationId: string, createdBy?: string): Promise<Client> {
    return await db.client.create({
      data: {
        ...data,
        organizationId,
        createdBy
      },
      include: {
        creator: {
          select: { id: true, name: true, email: true }
        }
      }
    })
  }

  async updateClient(data: UpdateClientData, organizationId: string): Promise<Client> {
    const { id, ...updateData } = data
    
    return await db.client.update({
      where: { id, organizationId },
      data: updateData,
      include: {
        creator: {
          select: { id: true, name: true, email: true }
        }
      }
    })
  }

  async deleteClient(id: string, organizationId: string): Promise<void> {
    await db.client.delete({
      where: { id, organizationId }
    })
  }

  async getClientStats(organizationId: string) {
    const clients = await db.client.groupBy({
      by: ['status'],
      where: { organizationId },
      _count: true,
      _sum: { value: true }
    })

    const totalValue = await db.client.aggregate({
      where: { organizationId },
      _sum: { value: true },
      _count: true
    })

    return {
      byStatus: clients,
      totalValue: totalValue._sum.value || 0,
      totalClients: totalValue._count
    }
  }
}

export const clientService = new ClientService()