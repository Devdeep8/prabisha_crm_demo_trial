import { db } from '@/lib/db'
import type { InternalProduct, Prisma } from '@prisma/client'

export interface CreateProductData {
  name: string
  description?: string
  price?: number
  category?: string
  isActive?: boolean
}

export interface UpdateProductData extends Partial<CreateProductData> {
  id: string
}

class OrganizationService {
  async getOrganization(id: string): Promise<any> {
    return await db.organization.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            users: true,
            clients: true,
            products: true,
            updates: true
          }
        }
      }
    })
  }

  async updateOrganization(id: string, data: { name?: string; domain?: string; logo?: string; theme?: string }): Promise<any> {
    return await db.organization.update({
      where: { id },
      data
    })
  }

  async getOrganizationStats(organizationId: string) {
    const [userCount, clientCount, productCount, updateCount] = await Promise.all([
      db.user.count({ where: { organizationId, isActive: true } }),
      db.client.count({ where: { organizationId } }),
      db.internalProduct.count({ where: { organizationId, isActive: true } }),
      db.update.count({ where: { organizationId, createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } } })
    ])

    const clientValue = await db.client.aggregate({
      where: { organizationId },
      _sum: { value: true }
    })

    return {
      users: userCount,
      clients: clientCount,
      products: productCount,
      recentUpdates: updateCount,
      totalValue: clientValue._sum.value || 0
    }
  }
}

class ProductService {
  async getProducts(organizationId: string): Promise<InternalProduct[]> {
    return await db.internalProduct.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' }
    })
  }

  async getProduct(id: string, organizationId: string): Promise<InternalProduct | null> {
    return await db.internalProduct.findFirst({
      where: { id, organizationId }
    })
  }

  async createProduct(data: CreateProductData, organizationId: string): Promise<InternalProduct> {
    return await db.internalProduct.create({
      data: {
        ...data,
        organizationId
      }
    })
  }

  async updateProduct(data: UpdateProductData, organizationId: string): Promise<InternalProduct> {
    const { id, ...updateData } = data
    
    return await db.internalProduct.update({
      where: { id, organizationId },
      data: updateData
    })
  }

  async deleteProduct(id: string, organizationId: string): Promise<void> {
    await db.internalProduct.delete({
      where: { id, organizationId }
    })
  }

  async getProductsByCategory(organizationId: string): Promise<Record<string, InternalProduct[]>> {
    const products = await this.getProducts(organizationId)
    
    return products.reduce((acc, product) => {
      const category = product.category || 'Uncategorized'
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(product)
      return acc
    }, {} as Record<string, InternalProduct[]>)
  }
}

export const organizationService = new OrganizationService()
export const productService = new ProductService()