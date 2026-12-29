
/* IMPORT */

import { describe } from 'fava';
import colors from 'tiny-colors';
import truncate from '../dist/index.js';

/* MAIN */

describe ( 'tiny-truncate', it => {

  it ( 'respects the explicit width option', t => {

    t.is ( truncate ( 'abcdefghijklmnopqrstuvwxyz0123456789', { width: 5 } ), 'abcd…' );
    t.is ( truncate ( 'abcdefghijklmnopqrstuvwxyz0123456789', { width: 10, ellipsis: '~' } ), 'abcdefghi~' );

  });

  it ( 'respects width: 0', t => {

    t.is ( truncate ( 'abcdef', { width: 0 } ), '' );

  });

  it ( 'truncates ANSI strings using the explicit width option', t => {

    t.is ( truncate ( colors.red ( 'abcdefghijklmnopqrstuvwxyz' ), { width: 5 } ), colors.red ( 'abcd…' ) );

  });

  it ( 'uses terminal window width minus 1 when width is omitted', t => {

    const stdout = process.stdout;
    const original = stdout.getWindowSize;

    try {

      stdout.getWindowSize = () => [ 12, 40 ];
      t.is ( truncate ( 'abcdefghijklmnopqrstuvwxyz' ), 'abcdefghij…' );

      stdout.getWindowSize = () => undefined;
      t.is ( truncate ( 'abcdefghijklmnopqrstuvwxyz0123456789' ), 'abcdefghijklmnopqrstuvw…' );

    } finally {

      stdout.getWindowSize = original;

    }

  });

});
