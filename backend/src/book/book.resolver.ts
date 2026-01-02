import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Book } from './book.entity';
import { PrismaService } from '../prisma.service';

@Resolver(() => Book)
export class BookResolver {
  constructor(private prisma: PrismaService) {}

  // 1. Feature: Get all books
  @Query(() => [Book], { name: 'books', description: 'Get all books' })
  async getBooks() {
    return this.prisma.book.findMany();
  }

  // 2. Feature: Create a book
  @Mutation(() => Book)
  async createBook(
    @Args('name') name: string,
    @Args('description') description: string,
  ) {
    return this.prisma.book.create({
      data: { name, description },
    });
  }
}
