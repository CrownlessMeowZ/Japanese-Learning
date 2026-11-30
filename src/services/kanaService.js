import {
  getKanaSections as rawGetKanaSections,
  getSelectedKanaItems as rawGetSelectedKanaItems,
  getAllRowIds as rawGetAllRowIds,
  getSeionRowIds as rawGetSeionRowIds,
} from '../data/kanaData.js';

export const getKanaSections = (scriptType = 'hiragana') => rawGetKanaSections(scriptType);

export const getSelectedKanaItems = (scriptType = 'hiragana', selectedRowIds = []) =>
  rawGetSelectedKanaItems(scriptType, selectedRowIds);

export const getAllRowIds = (scriptType = 'both') => rawGetAllRowIds(scriptType);

export const getSeionRowIds = () => rawGetSeionRowIds();

export async function getKanaSectionsAsync(scriptType = 'hiragana') {
  return getKanaSections(scriptType);
}

export async function getSelectedKanaItemsAsync(scriptType = 'hiragana', selectedRowIds = []) {
  return getSelectedKanaItems(scriptType, selectedRowIds);
}
