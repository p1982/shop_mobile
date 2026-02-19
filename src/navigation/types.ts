import { Flows } from './flows';

export type RootStackParamList = {
  [Flows.MainFlow]: { screen?: keyof MainTabsParamList } | undefined;
  [Flows.AuthFlow]: { screen?: keyof AuthStackParamList } | undefined;
  Modal: undefined;
  ProfileModal: undefined;
};

export type MainTabsParamList = {
  Home: undefined;
  Explore: undefined;
  Categories: undefined;
  Products: { categoryId: number };
  ProductDetail: { productId: number };
  Favorites: undefined;
  Settings: undefined;
  Signin: undefined;
  Signup: undefined;
};

export type AuthStackParamList = {
  Signin: undefined;
  Signup: undefined;
};
