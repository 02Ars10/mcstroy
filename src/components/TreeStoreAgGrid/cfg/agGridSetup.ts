import { ModuleRegistry, ValidationModule } from 'ag-grid-community';
import {
  ClientSideRowModelModule
} from 'ag-grid-community';

import {
  RowGroupingModule,
  TreeDataModule
} from 'ag-grid-enterprise';

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  RowGroupingModule,
  TreeDataModule, 
  ValidationModule 
]);

import 'ag-grid-enterprise';