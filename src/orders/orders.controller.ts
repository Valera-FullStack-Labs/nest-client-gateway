import { Controller, Get, Post, Body, Patch, Param, Delete, Inject, ParseUUIDPipe, Query } from '@nestjs/common';

import { ClientProxy, RpcException } from '@nestjs/microservices';
import { CreateOrderDto, OrderPaginationDto, StatusDto } from './dto';
import { first, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { NATS_SERVICE } from 'src/config';

@Controller('orders')
export class OrdersController {
  
  constructor(
    @Inject(NATS_SERVICE) private readonly client: ClientProxy
  ) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.client.send('createOrder', createOrderDto);
  }

  @Get()
  async findAll(@Query() orderPaginationDto: OrderPaginationDto) {
    try {
      const orders = await firstValueFrom(
        this.client.send('findAllOrders', orderPaginationDto)
      );
      return orders;
    }catch (error) {
      console.error(`Error fetching orders: ${error.message}`);
      throw new RpcException(error);
    }
  }

  @Get('id/:id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {

    try {
      const order = await firstValueFrom(
        this.client.send('findOneOrder', { id }).pipe(first())
      );
      return order;
    }catch (error) {
      throw new RpcException(error);
    }
  }


  @Get(':status')
  async findAllByStatus(
      @Param() statusDto: StatusDto,
      @Query() paginationDto: PaginationDto
    ) {

    try {
      return this.client.send('findAllOrders',{
        ...paginationDto,
        status: statusDto.status
      })
    }catch (error) {
      throw new RpcException(error);
    }
  }

  @Patch(':id')
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() statusDto: StatusDto
  ) {
    try {
      console.log('Body recibido:', statusDto);
      if (!statusDto || typeof statusDto.status === 'undefined') {
        throw new RpcException('El body debe incluir la propiedad "status"');
      }
      console.log(`Changing status of order ${id} to ${statusDto.status}`);
      return this.client.send('changeOrderStatus', {
        id,
        status: statusDto.status
      });
    } catch (error) {
      console.error(`Error changing order status: ${error.message}`);
      throw new RpcException(error);
    }
  }

}
