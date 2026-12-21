/**
 * Questions « expression » des modules de maths : écritures équivalentes acceptées, erreurs classiques
 * refusées, avec le vrai comparateur. À compléter avec chaque nouvelle question de ce type.
 */
import { expect, it } from 'vitest';
import { sameExpression, stripConstant } from './expr';
const cases: [string, boolean, string[], string[]][] = [
  // attendue, constante, acceptées, refusées
  ['6 + 4 \\times 0{,}5^{n}', false, ['6+4\\left(\\frac{1}{2}\\right)^n', '6+\\frac{4}{2^n}', '6+4\\cdot 0.5^n', '6+2^{2-n}'], ['6+4\\times 0{,}5^{n+1}', '10\\times0{,}5^n', '6+0{,}5^n']],
  ['(n+1)^2', false, ['n^2+2n+1', '\\left(n+1\\right)^{2}', 'S_n=(n+1)^2'], ['n^2', 'n^2+1', '2n+1']],
  ['\\frac{1}{n+1}', false, ['(n+1)^{-1}', '\\frac{1}{1+n}'], ['\\frac{1}{n}', 'n+1']],
  ['(1-x)e^{-x}', false, ['e^{-x}-xe^{-x}', '\\frac{1-x}{e^x}', '-(x-1)\\exp(-x)'], ['(1+x)e^{-x}', 'e^{-x}', '-xe^{-x}']],
  ['\\frac{2x}{x^2+1}', false, ['2x(x^2+1)^{-1}', '\\frac{2x}{1+x^{2}}'], ['\\frac{1}{x^2+1}', '\\frac{2x}{x^2}']],
  ['\\frac{1}{\\sqrt{2x+1}}', false, ['(2x+1)^{-\\frac12}', '\\frac{2}{2\\sqrt{2x+1}}'], ['\\frac{1}{2\\sqrt{2x+1}}', '\\sqrt{2x+1}']],
  ['x-1', false, ['-1+x', 'y=x-1', 'y = x - 1'], ['x', 'x+1', 'y=x']],
  ['\\frac{1}{2}e^{x^2} + C', true, ['\\frac{e^{x^2}}{2}', '\\frac12e^{x^2}+C', '0{,}5e^{x^2}+3'], ['e^{x^2}', '2xe^{x^2}', '\\frac{1}{2}e^{2x}']],
  ['\\frac{1}{2}\\ln(2x+1) + C', true, ['\\frac{\\ln(2x+1)}{2}', '\\ln\\sqrt{2x+1}', '\\frac{1}{2}\\ln\\left|2x+1\\right|+C', '\\frac12\\ln(4x+2)'], ['\\ln(2x+1)', '\\frac{1}{2x+1}']],
  ['3e^{2x}', false, ['3\\exp(2x)', '3\\left(e^{x}\\right)^2', 'y(x)=3e^{2x}'], ['e^{2x}', '3e^{x}', '2e^{3x}']],
  ['4 - 3e^{-x}', false, ['-3e^{-x}+4', '4-\\frac{3}{e^{x}}'], ['4+3e^{-x}', '1', '4-e^{-x}']],
  ['\\left(\\frac{1}{2}\\right)^{n}', false, ['\\frac{1}{2^n}', '0{,}5^n', '2^{-n}'], ['\\frac{n}{2}', '\\frac12']],
  ['x^2 + 1', false, ['1+x^2', 'F(x)=x^2+1'], ['x^2', 'x^2+C', '2x']],
  ['n', false, ['a_n=n', '1+(n-1)'], ['n+1', '1', 'n^2']],
  ['20 + 70e^{-\\frac{t}{10}}', false, ['70\\exp(-0{,}1t)+20', '20+\\frac{70}{e^{t/10}}', 'T(t)=20+70e^{-0.1t}'], ['90e^{-\\frac{t}{10}}', '20+70e^{-10t}', '70e^{-\\frac{t}{10}}']],
  // Maths spécialité, niveau expert
  ['\\frac{n}{n+1}', false, ['1-\\frac{1}{n+1}', 'S_n=\\frac{n}{n+1}'], ['\\frac{1}{n+1}', '1']],
  ['\\ln x', false, ['\\ln(x)', "f'(x)=\\ln x"], ['x\\ln x', '\\frac{1}{x}']],
  ['-2xe^{-x^2}', false, ['-2x\\exp(-x^2)', '\\frac{-2x}{e^{x^2}}'], ['-2xe^{-2x}', 'e^{-x^2}', '-x^2e^{-x^2}']],
  ['ex', false, ['e\\cdot x', 'y=ex', 'e^1x'], ['x', 'e^x', 'ex+1']],
  ['x\\ln x - x + C', true, ['x(\\ln x-1)', 'x\\ln x-x+5'], ['x\\ln x', '\\frac{1}{x}']],
  ['\\frac{1}{2}\\ln(x^2+1) + C', true, ['\\ln\\sqrt{x^2+1}', '\\frac{\\ln(1+x^2)}{2}'], ['\\ln(x^2+1)', '\\frac{1}{x^2+1}']],
  ['-\\frac{1}{2}\\cos(2x) + C', true, ['\\sin^2 x', '-\\frac{\\cos 2x}{2}+1'], ['\\frac{1}{2}\\cos(2x)', '-\\cos(2x)']],
  ['3 - 3e^{-2x}', false, ['3(1-e^{-2x})'], ['3e^{-2x}', '3-3e^{2x}']],
  ['1 - 0{,}9^{n}', false, ['1-\\left(\\frac{9}{10}\\right)^n', '1-0.9^n'], ['0{,}9^n', '1-0{,}1^n', '0{,}1n']],
  // Maths expertes, niveau expert
  ['n \\times 2^{n-1}', false, ['\\frac{n2^n}{2}', 'b_n=n\\cdot2^{n-1}'], ['2^{n-1}', 'n2^n', '2n-1']],
  ['\\frac{2^n - (-1)^n}{3}', false, ['\\frac{1}{3}2^n-\\frac{1}{3}(-1)^n', 'u_n=\\frac{2^n+(-1)^{n+1}}{3}'], ['\\frac{2^n+(-1)^n}{3}', '\\frac{2^n-1}{3}', '2^n-(-1)^n']],
  ['\\frac{4}{7} + \\frac{3}{7} \\times 0{,}3^{n}', false, ['\\frac{4+3\\cdot0.3^n}{7}', 'p_n=\\frac{4}{7}+\\frac{3}{7}\\left(\\frac{3}{10}\\right)^n'], ['\\frac{4}{7}', '\\frac{4}{7}+0{,}3^n', '\\frac{3}{7}+\\frac{4}{7}\\times0{,}3^n']],
  // Physique-chimie, niveau expert
  ['2 - \\frac{x^2}{5}', false, ['2-0{,}2x^2', 'y=2-\\frac{x^2}{5}'], ['2-\\frac{x^2}{50}', '2-5x^2', '\\frac{x^2}{5}-2']],
  ['5\\left(1 - e^{-\\frac{t}{2}}\\right)', false, ['5-5e^{-t/2}', '5-5\\exp(-0{,}5t)'], ['5e^{-\\frac{t}{2}}', '5(1-e^{-2t})', '5(1-e^{\\frac{t}{2}})']],
  ['0{,}5e^{-0{,}1t}', false, ['\\frac{1}{2}e^{-\\frac{t}{10}}', '0.5\\exp(-0.1t)'], ['0{,}5e^{0{,}1t}', '0{,}5e^{-t}', '0{,}5-0{,}1t']],
  ['200 - 180e^{-\\frac{t}{15}}', false, ['200+(20-200)e^{-t/15}', 'T(t)=200-180\\exp(-\\frac{t}{15})'], ['20+180e^{-\\frac{t}{15}}', '200-180e^{-15t}', '200e^{-\\frac{t}{15}}']],
  // Maths : formules à connaître par cœur (module maths-formules)
  ['\\frac{-b + \\sqrt{b^2 - 4ac}}{2a}', false, ['\\frac{-b+\\sqrt{b^2-4ac}}{2a}', '-\\frac{b}{2a}+\\frac{\\sqrt{b^2-4ac}}{2a}'], ['\\frac{-b-\\sqrt{b^2-4ac}}{2a}', '\\frac{b+\\sqrt{b^2-4ac}}{2a}', '\\frac{-b+\\sqrt{b^2-4ac}}{a}']],
  ['-\\frac{b}{a}', false, ['\\frac{-b}{a}', '-b/a'], ['\\frac{b}{a}', '\\frac{c}{a}', '-\\frac{b}{2a}']],
  ['b^2 - 4ac', false, ['b^2-4ac', '-4ac+b^2', '(b)^2-4ac'], ['b^2+4ac', '4ac-b^2', 'b-4ac']],
  ['\\frac{n(u_1 + u_n)}{2}', false, ['\\frac{n}{2}(u_1+u_n)', 'S_n=\\frac{n(u_n+u_1)}{2}'], ['n(u_1+u_n)', '\\frac{u_1+u_n}{2}', '\\frac{n}{2}(u_1-u_n)']],
  ['u_1\\frac{1 - q^n}{1 - q}', false, ['u_1\\frac{q^n-1}{q-1}', '\\frac{u_1(1-q^n)}{1-q}'], ['u_1\\frac{1-q^{n+1}}{1-q}', 'u_1\\frac{1-q^n}{1+q}']],
  ['b^2 + c^2 - 2bc\\cos A', false, ['c^2+b^2-2cb\\cos A', 'b^2+c^2-2bc\\cos(A)'], ['b^2+c^2+2bc\\cos A', 'b^2+c^2-2bc', 'b^2+c^2-2bc\\cos B']],
  ['a^3 - 3a^2b + 3ab^2 - b^3', false, ['(a-b)^3', 'a^3+3ab^2-3a^2b-b^3'], ['a^3-b^3', 'a^3+3a^2b+3ab^2+b^3', 'a^3-3a^2b-3ab^2-b^3']],
  ['x^4 + 4x^3 + 6x^2 + 4x + 1', false, ['(x+1)^4', '1+4x+6x^2+4x^3+x^4'], ['x^4+1', 'x^4+4x^3+4x^2+4x+1', '(x-1)^4']],
  ['\\frac{x^{n+1}}{n+1} + C', true, ['\\frac{x^{n+1}}{n+1}+C', '\\frac{1}{n+1}x^{n+1}+4'], ['x^{n+1}', '\\frac{x^n}{n+1}', 'nx^{n-1}']],
  ['\\frac{ad - bc}{(cx + d)^2}', false, ['\\frac{ad-bc}{(cx+d)^2}', '\\frac{da-bc}{(d+cx)^2}'], ['\\frac{ad+bc}{(cx+d)^2}', '\\frac{bc-ad}{(cx+d)^2}', '\\frac{a}{c}']],
  ['\\frac{r_1}{r_2}', false, ['r_1/r_2', '\\frac{r_1}{r_2}'], ['r_1r_2', '\\frac{r_2}{r_1}']],
  ['\\theta_1 - \\theta_2', false, ['-\\theta_2+\\theta_1'], ['\\theta_1+\\theta_2', '\\theta_2-\\theta_1', '\\frac{\\theta_1}{\\theta_2}']],
  // Maths : trigonométrie et loi binomiale (module maths-formules)
  ['\\sin a\\sin b', false, ['\\sin b\\sin a', '\\sin(a)\\sin(b)'], ['\\cos a\\cos b', '\\sin a\\cos b', '-\\sin a\\sin b']],
  ['2\\cos^2 a - 1', false, ['\\cos^2 a-\\sin^2 a', '1-2\\sin^2 a'], ['2\\cos^2 a+1', '\\cos^2 a+\\sin^2 a', '2\\cos a-1']],
  ['am + b', false, ['ma+b', 'b+am'], ['a^2m+b', 'a(m+b)', 'am']],
  ['a^2 v', false, ['va^2', 'a\\cdot a\\cdot v'], ['av+b', 'av', 'a^2v+b']],
  ['t - m^2', false, ['-m^2+t', 't-m\\cdot m'], ['t+m^2', 'm^2-t', 't-m']],
  ['np(1 - p)', false, ['n(p-p^2)', 'pn(1-p)'], ['np', 'n(1-p)', 'np(1+p)']],
  ['1 - (1 - p)^n', false, ['-(1-p)^n+1'], ['(1-p)^n', '1-p^n', '1+(1-p)^n']],
  // Abbon showcase (English)
  ['3x^2 - 2', false, ['-2+3x^2', "f'(x)=3x^2-2", '3\\cdot x^2-2'], ['3x^2', 'x^2-2', '3x-2']],
  ['x^2 + 2x + 1', false, ['(x+1)^2', '1+2x+x^2'], ['x^2+1', 'x^2+x+1']],
  ['\\pi r^2', false, ['r^2\\pi', 'A=\\pi r^2', '\\pi\\cdot r\\cdot r'], ['2\\pi r', '\\pi r', 'r^2']],
  ['x^2 + C', true, ['x^2', 'x^2+5', 'x^2+C'], ['2x', '\\frac{x^2}{2}']],
];
it.each(cases)('%s', (expected, constant, ok, ko) => {
  const opts = { constant };
  // La source garde « + C » ; parseExpressionAnswer le retire, comme ici.
  const exp = constant ? stripConstant(expected) : expected;
  for (const g of ok) expect([g, sameExpression(exp, g, opts)]).toEqual([g, true]);
  for (const g of ko) expect([g, sameExpression(exp, g, opts)]).toEqual([g, false]);
});
