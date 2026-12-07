import { definePreset } from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';

const TONS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

/** Aponta cada tom da escala para a variável CSS definida no @theme do Tailwind (styles.css). */
const escala = (nome: string) =>
  Object.fromEntries(TONS.map((tom) => [tom, `var(--color-${nome}-${tom})`]));

export const TadsPreset = definePreset(Aura, {
  primitive: {
    // "Ver detalhes" usa severity="success": o verde do protótipo substitui o verde padrão.
    green: escala('secondary'),
  },
  components: {
    // Estrelas das avaliações em dourado, como no protótipo.
    rating: {
      colorScheme: {
        light: { icon: { activeColor: 'var(--color-gold)', hoverColor: 'var(--color-gold)' } },
      },
    },
  },
  semantic: {
    primary: escala('primary'),
    colorScheme: {
      light: {
        primary: {
          color: '{primary.600}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.700}',
          activeColor: '{primary.800}',
        },
      },
    },
  },
});
