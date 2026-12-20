// Gegevens voor de <head> die PageMeta doorgeeft terwijl de pagina's
// tijdens de build als HTML worden opgebouwd. In de browser blijft dit leeg.
export interface CollectedHead {
  title: string;
  description: string;
  pathname: string;
}

export const collectedHead: { current: CollectedHead | null } = { current: null };
