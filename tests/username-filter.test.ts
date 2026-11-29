import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {isInappropriateUsername} from '../server/auth.ts';

describe('isInappropriateUsername', () => {
  it('allows normal Hungarian and English eco usernames', () => {
    assert.equal(isInappropriateUsername('oko_felfedezo'), false);
    assert.equal(isInappropriateUsername('Kovács_Anna'), false);
    assert.equal(isInappropriateUsername('EcoHero2026'), false);
    assert.equal(isInappropriateUsername('ZöldKerékpár'), false);
  });

  it('rejects direct slurs and profanity (case-insensitive)', () => {
    assert.equal(isInappropriateUsername('BadNaziUser'), true);
    assert.equal(isInappropriateUsername('kurva_okos'), true);
    assert.equal(isInappropriateUsername('FuckEco'), true);
  });

  it('rejects leet-speak, accented, and separator obfuscations', () => {
    assert.equal(isInappropriateUsername('n1ggga_99'), true);
    assert.equal(isInappropriateUsername('k.u.r.v.a'), true);
    assert.equal(isInappropriateUsername('f_u_c_k_1'), true);
    assert.equal(isInappropriateUsername('b4zdm3g'), true);
    assert.equal(isInappropriateUsername('náci_teszt'), true);
  });
});
