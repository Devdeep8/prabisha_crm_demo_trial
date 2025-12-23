import { db } from '@/lib/db'
import type { Update, Prisma } from '@prisma/client'

export interface CreateUpdateData {
  title: string
  content: string
  type?: string
  isPublic?: boolean
  clientId?: string
}

export interface UpdateUpdateData extends Partial<CreateUpdateData> {
  id: string
}

class UpdateService {
  async getUpdates(organizationId: string, limit?: number): Promise<Update[]> {
    return await db.update.findMany({
      where: { organizationId },
      include: {
        author: {
          select: { id: true, name: true, email: true }
        },
        client: {
          select: { id: true, name: true, company: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit
    })
  }

  async getUpdatesByClient(clientId: string, organizationId: string): Promise<Update[]> {
    return await db.update.findMany({
      where: { clientId, organizationId },
      include: {
        author: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }

  async getUpdate(id: string, organizationId: string): Promise<Update | null> {
    return await db.update.findFirst({
      where: { id, organizationId },
      include: {
        author: {
          select: { id: true, name: true, email: true }
        },
        client: {
          select: { id: true, name: true, company: true }
        }
      }
    })
  }

  async createUpdate(data: CreateUpdateData, organizationId: string, authorId: string): Promise<Update> {
    return await db.update.create({
      data: {
        ...data,
        organizationId,
        authorId
      },
      include: {
        author: {
          select: { id: true, name: true, email: true }
        },
        client: {
          select: { id: true, name: true, company: true }
        }
      }
    })
  }

  async updateUpdate(data: UpdateUpdateData, organizationId: string): Promise<Update> {
    const { id, ...updateData } = data
    
    return await db.update.update({
      where: { id, organizationId },
      data: updateData,
      include: {
        author: {
          select: { id: true, name: true, email: true }
        },
        client: {
          select: { id: true, name: true, company: true }
        }
      }
    })
  }

  async deleteUpdate(id: string, organizationId: string): Promise<void> {
    await db.update.delete({
      where: { id, organizationId }
    })
  }

  async getRecentUpdates(organizationId: string, days: number = 7): Promise<Update[]> {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    return await db.update.findMany({
      where: {
        organizationId,
        createdAt: { gte: startDate }
      },
      include: {
        author: {
          select: { id: true, name: true, email: true }
        },
        client: {
          select: { id: true, name: true, company: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }
}

export const updateService = new UpdateService()