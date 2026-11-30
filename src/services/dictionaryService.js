import { offlineDictionary } from '../data/offlineDictionary.js';
import { getLessonVocabularySync } from './contentService.js';

export const getOfflineDictionaryEntriesSync = () =>
  Array.isArray(offlineDictionary) ? offlineDictionary : [];

export const getAllVocabularyEntriesSync = () => getLessonVocabularySync('all');

export async function getOfflineDictionaryEntries() {
  return getOfflineDictionaryEntriesSync();
}
