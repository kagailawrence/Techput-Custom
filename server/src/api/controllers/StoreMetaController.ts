import { Body, Get, JsonController, Put } from 'routing-controllers';

import { StoreMeta } from '../models/StoreMeta';
import { StoreMetaService } from '../services/StoreMetaService';

@JsonController('/store-meta')
export class StoreMetaController {

    constructor(
        private storeMetaService: StoreMetaService
    ) { }

    @Get()
    public get(): Promise<StoreMeta> {
        return this.storeMetaService.get();
    }

    @Put()
    public update(@Body() body: Partial<StoreMeta>): Promise<StoreMeta> {
        return this.storeMetaService.update(body);
    }

}
