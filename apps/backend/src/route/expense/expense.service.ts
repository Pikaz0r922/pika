import { Injectable } from '@nestjs/common';
import { PrismaService } from "../../prisma/prisma.service"
import { Prisma } from "../../../generated/prisma/client"

@Injectable()
export class ExpenseService {
  constructor(private prisma: PrismaService) {}
}
