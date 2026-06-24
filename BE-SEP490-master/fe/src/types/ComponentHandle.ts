export type ComponentHandle = {
  focus?: () => void;
  blur?: () => void;
  click?: () => void;
  open?: () => void;
  close?: () => void;
};
