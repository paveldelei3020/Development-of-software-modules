export interface Character {
  id: string;
  name: string;
  actor: string;
  gender: string;
  house: string;
  alive: boolean;
  image: string;
  wand: {
    wood: string;
    core: string;
    length: number | null;
  };
}