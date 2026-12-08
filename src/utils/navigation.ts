import { Href, router } from 'expo-router';

/**
 * Leave a flow screen for a tab screen: close the flow first, then switch.
 * Navigating straight there would push a second copy of the tabs on top (it looks like going forward).
 */
export function closeFlowTo(href: Href) {
  if (router.canDismiss()) router.dismissAll();
  router.navigate(href);
}
