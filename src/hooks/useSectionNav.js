import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToSection } from '../lib/scroll';

// Returns goTo(id). On the home page it scrolls; on any other page
// (Privacy, Terms) it first goes home, then App's ScrollManager scrolls.
export default function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (id) => {
      if (pathname === '/') {
        scrollToSection(id);
      } else {
        navigate({ pathname: '/', hash: `#${id}` });
      }
    },
    [pathname, navigate]
  );
}
