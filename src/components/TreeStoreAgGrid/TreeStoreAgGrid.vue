<script setup lang="ts">
import { computed } from "vue";
import { AgGridVue } from "ag-grid-vue3";
import type { ColDef } from "ag-grid-community";

import "../TreeStoreAgGrid/cfg/agGridSetup";

import { TreeStore, type BaseTreeItem } from "../../utils/tree/TreeStore";
import { items } from "../../mock/mockItemsTree";

const store = new TreeStore(items);

function buildPath(item: BaseTreeItem): string[] {
  return store
    .getAllParents(item.id)
    .reverse()
    .map((i) => String(i.id));
}

const rowData = computed(() =>
  store.getAll().map((item) => ({
    ...item,
    path: buildPath(item),
    isGroup: store.getChildren(item.id).length > 0,
  })),
);

const columnDefs: ColDef[] = [
  {
    headerName: "№ п/п",
    valueGetter: (params) => (params.node?.rowIndex ?? 0) + 1,
    width: 90,
  },
  {
    headerName: "Наименование",
    field: "label",
  },
];

const autoGroupColumnDef: ColDef = {
  headerName: "Категория",
  valueGetter: (params) => (params?.data?.isGroup ? "Группа" : "Элемент"),
};
</script>

<template>
  <AgGridVue
    class="ag-theme-alpine"
    theme="legacy"
    :autoGroupColumnDef="autoGroupColumnDef"
    :rowData="rowData"
    :columnDefs="columnDefs"
    :treeData="true"
    :getDataPath="(data) => data.path"
    :groupDefaultExpanded="-1"
    :animateRows="true"
    style="height: 100vh"
  />
</template>

<style>
@import "ag-grid-community/styles/ag-grid.css";
@import "ag-grid-community/styles/ag-theme-alpine.css";
</style>
