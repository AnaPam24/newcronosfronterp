// ** Icon imports
import HomeOutline from 'mdi-material-ui/HomeOutline'
import EmailOutline from 'mdi-material-ui/EmailOutline'
import ShieldOutline from 'mdi-material-ui/ShieldOutline'
import NetworkOutline from 'mdi-material-ui/NetworkOutline'
import AlphaACircle from 'mdi-material-ui/AlphaACircle'
import Blinds from 'mdi-material-ui/Blinds'
import BlindsOpen from 'mdi-material-ui/BlindsOpen'
import { NavGroup, NavLink } from 'src/@core/layouts/types'

// ** Type import
import { VerticalNavItemsType } from 'src/@core/layouts/types'

import { AuthContext } from 'src/context/AuthContext'

import { useContext, Children } from 'react';



const navigation = (): VerticalNavItemsType => {

  const slugify = (str: string): string =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  // Get loggin user properties
  const { user } = useContext(AuthContext);

  // Get user available products (indexes are categories!!)
  const myProducts = user.myProducts;

  // Construct final menu:
  let userMenu = [
    {
      sectionTitle: 'Home'
    },
    {
      title: 'Order list',
      icon: HomeOutline,
      path: '/home'
    }/*,
    {
      title: 'Second Page',
      icon: EmailOutline,
      path: '/second-page'
    },
    {
      title: 'Access Control',
      icon: ShieldOutline,
      path: '/acl',
      action: 'read',
      subject: 'acl-page'
    }*/,
    {
      sectionTitle: 'Product Config',
    }
  ];

  const createFinalMenu = () => {
    const finalMenu = [];
    // Lines
    for(const line in myProducts) {
      finalMenu.push({
        title: line,
        icon: Blinds,
        children: []
      })
    }
  
    // Principal categories
    let i = 1,
        j = 1;
    for(const item of finalMenu) {
      let principalCategories = []
      for(const itemCategory in myProducts[item.title]) {
        const principalCategoriesAttributes: NavGroup = {
          title: itemCategory + '\u3164'.repeat(i),
          icon: BlindsOpen,
          children: []
        }
        principalCategories.push(principalCategoriesAttributes)
        i++;
        
        for(const item2 in myProducts[item.title][itemCategory]) {
          if (typeof myProducts[item.title][itemCategory][item2] === 'object') {
            // Other category
            const newCategory: NavGroup = {
              title: item2 + '\u3164'.repeat(j),
              icon: HomeOutline,
              children: []
            }
            for(const lastCategory in myProducts[item.title][itemCategory][item2]) {
              const newItemCategory: NavLink = {
                title: lastCategory,
                path: '/products/' + item.title.toLocaleLowerCase() + '/' + slugify(lastCategory),
                action: 'read',
                subject: slugify(lastCategory) + '-page'
              }
              newCategory.children.push(newItemCategory)
            }
            principalCategoriesAttributes.children.push(newCategory)
            j++;
          } else {
            // Is product!!!
            const product: NavLink = {
              title: item2,
              path: '/products/' + item.title.toLocaleLowerCase() + '/' + slugify(item2),
              action: 'read',
              subject: slugify(item2) + '-page'
            }
            principalCategoriesAttributes.children.push(product)
          }
        }
      }
      item.children = principalCategories
    }
  
    // Add new items to userMenu
    for(const newItem of finalMenu) {
      userMenu.push(newItem)
    }
  }

  createFinalMenu();
  
  return userMenu;
}

export default navigation
