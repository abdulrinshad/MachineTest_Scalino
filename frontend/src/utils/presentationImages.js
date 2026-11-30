import menuPancakes from '../assets/images/menu-pancakes.jpg';
import menuWaffle from '../assets/images/menu-waffle.jpg';
import menuSavoryToast from '../assets/images/menu-savory-toast.jpg';
import menuCake from '../assets/images/menu-cake.jpg';
import menuLatte from '../assets/images/menu-latte.jpg';
import menuChocolate from '../assets/images/menu-chocolate.jpg';
import menuGreentea from '../assets/images/menu-greentea.jpg';
import categoryBun from '../assets/images/category-bun.jpg';
import categoryCurry from '../assets/images/category-curry.jpg';
import menuBanner from '../assets/images/menu-banner.jpg';

export const CAFE_BANNER_IMAGE = menuBanner;
export const CAFE_HERO_IMAGE = menuLatte;
export const CAFE_STORY_IMAGE = menuPancakes;

const PRESENTATION_GALLERY = [
  menuLatte,
  menuPancakes,
  menuWaffle,
  categoryBun,
  menuSavoryToast,
  menuCake,
  menuChocolate,
  menuGreentea,
  categoryCurry,
];

const ITEM_KEYWORD_MAP = [
  { keywords: ['pancake', 'hotcake', 'crepe'], image: menuPancakes },
  { keywords: ['waffle'], image: menuWaffle },
  { keywords: ['toast', 'bread', 'chip', 'fries', 'sandwich', 'panini'], image: menuSavoryToast },
  { keywords: ['cake', 'banana', 'muffin', 'tart', 'brownie', 'pastry'], image: menuCake },
  { keywords: ['greentea', 'green tea', 'matcha', 'tea', 'chai'], image: menuGreentea },
  { keywords: ['chocolate', 'cocoa', 'mocha'], image: menuChocolate },
  { keywords: ['latte', 'coffee', 'espresso', 'cappuccino', 'americano', 'macchiato'], image: menuLatte },
  { keywords: ['curry', 'egg', 'masala', 'stew'], image: categoryCurry },
  { keywords: ['bun', 'brioche', 'croissant', 'roll', 'bagel'], image: categoryBun },
];

const CATEGORY_KEYWORD_MAP = [
  { keywords: ['breakfast', 'morning', 'brunch'], image: menuPancakes },
  { keywords: ['bun', 'bakery', 'bread', 'pastry'], image: categoryBun },
  { keywords: ['curry', 'egg', 'savory', 'kitchen', 'lunch'], image: categoryCurry },
  { keywords: ['coffee', 'espresso', 'beverage', 'drink'], image: menuLatte },
  { keywords: ['tea', 'matcha'], image: menuGreentea },
  { keywords: ['dessert', 'cake', 'sweet'], image: menuCake },
];

function matchFromMap(text, rules) {
  const normalized = String(text || '').toLowerCase();
  if (!normalized) return null;
  for (const rule of rules) {
    if (rule.keywords.some((kw) => normalized.includes(kw))) {
      return rule.image;
    }
  }
  return null;
}

/**
 * Resolves a local frontend presentation photograph for a menu item
 * without inventing or mutating backend API properties.
 * @param {object} item
 * @returns {string}
 */
export function getMenuItemPresentationImage(item) {
  const byName = matchFromMap(item?.Name, ITEM_KEYWORD_MAP);
  if (byName) return byName;

  const byCategory = matchFromMap(item?.CategoryName, CATEGORY_KEYWORD_MAP);
  if (byCategory) return byCategory;

  const idx = Math.abs(Number(item?.Id) || 0) % PRESENTATION_GALLERY.length;
  return PRESENTATION_GALLERY[idx];
}

/**
 * Resolves a local frontend presentation photograph for a menu category.
 * @param {object} category
 * @returns {string}
 */
export function getCategoryPresentationImage(category) {
  const byName = matchFromMap(category?.Name, CATEGORY_KEYWORD_MAP);
  if (byName) return byName;

  const idx = Math.abs(Number(category?.Id) || 0) % PRESENTATION_GALLERY.length;
  return PRESENTATION_GALLERY[idx];
}
