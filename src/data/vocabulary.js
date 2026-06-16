import parkBg from '../assets/park_bg.png';
import swingImg from '../assets/swing.png';
import slideImg from '../assets/slide.png';
import bearImg from '../assets/bear.png';
import bunnyImg from '../assets/bunny.png';
import butterflyImg from '../assets/butterfly.png';
import birdImg from '../assets/bird.png';
import flowerImg from '../assets/flower.png';

// Fallback to emojis if we don't have an image
const EMOJIS = {
  'hello': '👋',
  'goodbye': '🚪',
  'dog': '🐶',
  'cat': '🐱',
  'red': '🔴',
  'blue': '🔵',
  'green': '🟢',
  'yellow': '🟡'
};

export const PARK_SCENES = [
  {
    id: 'playground',
    background: parkBg
  }
];

export const ENCOUNTERS = [
  // Greetings
  {
    id: 'bear_greeting',
    friend: bearImg,
    prompt: 'Привет!',
    enPrompt: 'Hello!',
    items: [
      { id: 'hello', ru: 'Привет', en: 'hello', emoji: '👋' },
      { id: 'goodbye', ru: 'Пока', en: 'goodbye', emoji: '🚪' }
    ],
    target: 'hello'
  },
  // Playground
  {
    id: 'bunny_swing',
    friend: bunnyImg,
    prompt: 'Где качели?',
    enPrompt: 'Where is the swing?',
    items: [
      { id: 'swing', ru: 'качели', en: 'swing', image: swingImg },
      { id: 'slide', ru: 'горка', en: 'slide', image: slideImg }
    ],
    target: 'swing'
  },
  {
    id: 'bear_slide',
    friend: bearImg,
    prompt: 'Где горка?',
    enPrompt: 'Where is the slide?',
    items: [
      { id: 'slide', ru: 'горка', en: 'slide', image: slideImg },
      { id: 'swing', ru: 'качели', en: 'swing', image: swingImg }
    ],
    target: 'slide'
  },
  // Animals
  {
    id: 'butterfly_cat',
    friend: butterflyImg,
    prompt: 'Где кошка?',
    enPrompt: 'Where is the cat?',
    items: [
      { id: 'cat', ru: 'кошка', en: 'cat', emoji: '🐱' },
      { id: 'dog', ru: 'собака', en: 'dog', emoji: '🐶' }
    ],
    target: 'cat'
  },
  {
    id: 'bunny_dog',
    friend: bunnyImg,
    prompt: 'Где собака?',
    enPrompt: 'Where is the dog?',
    items: [
      { id: 'dog', ru: 'собака', en: 'dog', emoji: '🐶' },
      { id: 'pig', ru: 'свинья', en: 'pig', emoji: '🐷' }
    ],
    target: 'dog'
  },
  {
    id: 'bear_cow',
    friend: bearImg,
    prompt: 'Где корова?',
    enPrompt: 'Where is the cow?',
    items: [
      { id: 'cow', ru: 'корова', en: 'cow', emoji: '🐮' },
      { id: 'horse', ru: 'лошадь', en: 'horse', emoji: '🐴' }
    ],
    target: 'cow'
  },
  // Colors
  {
    id: 'butterfly_blue',
    friend: butterflyImg,
    prompt: 'Где синий цвет?',
    enPrompt: 'Where is the color blue?',
    items: [
      { id: 'blue', ru: 'синий', en: 'blue', emoji: '🔵' },
      { id: 'red', ru: 'красный', en: 'red', emoji: '🔴' }
    ],
    target: 'blue'
  },
  {
    id: 'bunny_yellow',
    friend: bunnyImg,
    prompt: 'Где жёлтый цвет?',
    enPrompt: 'Where is the color yellow?',
    items: [
      { id: 'yellow', ru: 'жёлтый', en: 'yellow', emoji: '🟡' },
      { id: 'green', ru: 'зелёный', en: 'green', emoji: '🟢' }
    ],
    target: 'yellow'
  },
  {
    id: 'bear_black',
    friend: bearImg,
    prompt: 'Где чёрный цвет?',
    enPrompt: 'Where is the color black?',
    items: [
      { id: 'black', ru: 'чёрный', en: 'black', emoji: '⚫' },
      { id: 'white', ru: 'белый', en: 'white', emoji: '⚪' }
    ],
    target: 'black'
  },
  // Nature
  {
    id: 'butterfly_sun',
    friend: butterflyImg,
    prompt: 'Где солнце?',
    enPrompt: 'Where is the sun?',
    items: [
      { id: 'sun', ru: 'солнце', en: 'sun', emoji: '☀️' },
      { id: 'moon', ru: 'луна', en: 'moon', emoji: '🌙' }
    ],
    target: 'sun'
  },
  {
    id: 'bunny_tree',
    friend: bunnyImg,
    prompt: 'Где дерево?',
    enPrompt: 'Where is the tree?',
    items: [
      { id: 'tree', ru: 'дерево', en: 'tree', emoji: '🌳' },
      { id: 'flower', ru: 'цветок', en: 'flower', emoji: '🌺' }
    ],
    target: 'tree'
  },
  // Body Parts
  {
    id: 'bear_eye',
    friend: bearImg,
    prompt: 'Где глаз?',
    enPrompt: 'Where is the eye?',
    items: [
      { id: 'eye', ru: 'глаз', en: 'eye', emoji: '👁️' },
      { id: 'ear', ru: 'ухо', en: 'ear', emoji: '👂' }
    ],
    target: 'eye'
  },
  {
    id: 'butterfly_hand',
    friend: butterflyImg,
    prompt: 'Где рука?',
    enPrompt: 'Where is the hand?',
    items: [
      { id: 'hand', ru: 'рука', en: 'hand', emoji: '✋' },
      { id: 'foot', ru: 'нога', en: 'foot', emoji: '🦶' }
    ],
    target: 'hand'
  },
  // Food
  {
    id: 'bunny_apple',
    friend: bunnyImg,
    prompt: 'Где яблоко?',
    enPrompt: 'Where is the apple?',
    items: [
      { id: 'apple', ru: 'яблоко', en: 'apple', emoji: '🍎' },
      { id: 'bread', ru: 'хлеб', en: 'bread', emoji: '🍞' }
    ],
    target: 'apple'
  },
  {
    id: 'bear_milk',
    friend: bearImg,
    prompt: 'Где молоко?',
    enPrompt: 'Where is the milk?',
    items: [
      { id: 'milk', ru: 'молоко', en: 'milk', emoji: '🥛' },
      { id: 'cheese', ru: 'сыр', en: 'cheese', emoji: '🧀' }
    ],
    target: 'milk'
  },
  // Vehicles
  {
    id: 'butterfly_car',
    friend: butterflyImg,
    prompt: 'Где машина?',
    enPrompt: 'Where is the car?',
    items: [
      { id: 'car', ru: 'машина', en: 'car', emoji: '🚗' },
      { id: 'bus', ru: 'автобус', en: 'bus', emoji: '🚌' }
    ],
    target: 'car'
  },
  {
    id: 'bunny_train',
    friend: bunnyImg,
    prompt: 'Где поезд?',
    enPrompt: 'Where is the train?',
    items: [
      { id: 'train', ru: 'поезд', en: 'train', emoji: '🚂' },
      { id: 'car', ru: 'машина', en: 'car', emoji: '🚗' }
    ],
    target: 'train'
  },
  // Goodbye
  {
    id: 'bear_goodbye',
    friend: bearImg,
    prompt: 'Пока!',
    enPrompt: 'Goodbye!',
    items: [
      { id: 'goodbye', ru: 'Пока', en: 'goodbye', emoji: '🚪' },
      { id: 'hello', ru: 'Привет', en: 'hello', emoji: '👋' }
    ],
    target: 'goodbye'
  }
];

export const PARK_BG = parkBg;

// Flat vocabulary list for the ProgressTracker
export const VOCABULARY = ENCOUNTERS.flatMap(enc => enc.items.map(item => ({
  ...item,
  category: enc.id
})));
