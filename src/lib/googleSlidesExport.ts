import { PRESENTATION_META, SLIDES_DATA, getStudentLabel } from '../data/slidesData';

const PT = 12700; // 1 point in EMU
const SLIDE_W = 720 * PT; // 10 inches = 9144000 EMU
const SLIDE_H = 405 * PT; // 5.625 inches = 5143500 EMU

const COLORS = {
  navy: { red: 0.039, green: 0.212, blue: 0.369 }, // #0A365E
  surface: { red: 0.067, green: 0.286, blue: 0.482 }, // #11497B
  red: { red: 0.757, green: 0.169, blue: 0.165 }, // #C12B2A
  green: { red: 0.0, green: 0.384, blue: 0.2 }, // #006233
  gold: { red: 0.992, green: 0.878, blue: 0.31 }, // #FDE04F
  white: { red: 1.0, green: 1.0, blue: 1.0 },
  sky: { red: 0.78, green: 0.886, blue: 0.969 }, // #C7E2F7
};

export interface ExportResult {
  presentationId: string;
  url: string;
  slideCount: number;
}

export async function exportPresentationToGoogleSlides(
  accessToken: string,
  onProgress?: (step: string) => void
): Promise<ExportResult> {
  onProgress?.('Création de la présentation Google Slides...');

  const createRes = await fetch(
    'https://slides.googleapis.com/v1/presentations',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: `${PRESENTATION_META.title} — ${PRESENTATION_META.institution} (2026-2027)`,
        pageSize: {
          width: { magnitude: SLIDE_W, unit: 'EMU' },
          height: { magnitude: SLIDE_H, unit: 'EMU' },
        },
      }),
    }
  );

  if (!createRes.ok) {
    const errBody = await createRes.text();
    throw new Error(
      `Échec de la création Google Slides (${createRes.status}) : ${errBody}`
    );
  }

  const created = await createRes.json();
  const presentationId: string = created.presentationId;
  const initialSlideId: string | undefined = created.slides?.[0]?.objectId;

  onProgress?.(`Mise en page des ${SLIDES_DATA.length} diapositives...`);

  const requests: Record<string, unknown>[] = [];

  if (initialSlideId) {
    requests.push({ deleteObject: { objectId: initialSlideId } });
  }

  for (let i = 0; i < SLIDES_DATA.length; i++) {
    const slide = SLIDES_DATA[i];
    const slideObjId = `est_slide_${slide.id}`;
    const redBarId = `est_red_${slide.id}`;
    const greenBarId = `est_green_${slide.id}`;
    const kickerId = `est_kicker_${slide.id}`;
    const titleId = `est_title_${slide.id}`;
    const subtitleId = `est_sub_${slide.id}`;
    const bodyBoxId = `est_body_${slide.id}`;
    const footerId = `est_footer_${slide.id}`;

    requests.push({
      createSlide: {
        objectId: slideObjId,
        insertionIndex: i,
        slideLayoutReference: { predefinedLayout: 'BLANK' },
      },
    });

    requests.push({
      updatePageProperties: {
        objectId: slideObjId,
        pageProperties: {
          pageBackgroundFill: {
            solidFill: { color: { rgbColor: COLORS.navy } },
          },
        },
        fields: 'pageBackgroundFill.solidFill.color',
      },
    });

    requests.push({
      createShape: {
        objectId: redBarId,
        shapeType: 'RECTANGLE',
        elementProperties: {
          pageObjectId: slideObjId,
          size: {
            width: { magnitude: 520 * PT, unit: 'EMU' },
            height: { magnitude: 6 * PT, unit: 'EMU' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 0,
            translateY: 0,
            unit: 'EMU',
          },
        },
      },
    });
    requests.push({
      updateShapeProperties: {
        objectId: redBarId,
        shapeProperties: {
          shapeBackgroundFill: { solidFill: { color: { rgbColor: COLORS.red } } },
          outline: { propertyState: 'NOT_RENDERED' },
        },
        fields: 'shapeBackgroundFill.solidFill.color,outline',
      },
    });

    requests.push({
      createShape: {
        objectId: greenBarId,
        shapeType: 'RECTANGLE',
        elementProperties: {
          pageObjectId: slideObjId,
          size: {
            width: { magnitude: 200 * PT, unit: 'EMU' },
            height: { magnitude: 6 * PT, unit: 'EMU' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 520 * PT,
            translateY: 0,
            unit: 'EMU',
          },
        },
      },
    });
    requests.push({
      updateShapeProperties: {
        objectId: greenBarId,
        shapeProperties: {
          shapeBackgroundFill: { solidFill: { color: { rgbColor: COLORS.green } } },
          outline: { propertyState: 'NOT_RENDERED' },
        },
        fields: 'shapeBackgroundFill.solidFill.color,outline',
      },
    });

    requests.push({
      createShape: {
        objectId: kickerId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideObjId,
          size: {
            width: { magnitude: 640 * PT, unit: 'EMU' },
            height: { magnitude: 24 * PT, unit: 'EMU' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 40 * PT,
            translateY: 22 * PT,
            unit: 'EMU',
          },
        },
      },
    });
    requests.push({
      insertText: {
        objectId: kickerId,
        text: `${getStudentLabel(slide.student)}  ·  ${slide.section}  ·  Diapositive ${slide.id} / ${SLIDES_DATA.length}`,
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: kickerId,
        style: {
          fontFamily: 'Plus Jakarta Sans',
          fontSize: { magnitude: 10, unit: 'PT' },
          bold: true,
          foregroundColor: { opaqueColor: { rgbColor: COLORS.gold } },
        },
        fields: 'fontFamily,fontSize,bold,foregroundColor',
      },
    });

    const fullTitle = `${slide.titlePrefix}${slide.titleHighlight}${slide.titleSuffix ?? ''}`;
    requests.push({
      createShape: {
        objectId: titleId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideObjId,
          size: {
            width: { magnitude: 640 * PT, unit: 'EMU' },
            height: { magnitude: 56 * PT, unit: 'EMU' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 40 * PT,
            translateY: 46 * PT,
            unit: 'EMU',
          },
        },
      },
    });
    requests.push({
      insertText: { objectId: titleId, text: fullTitle },
    });
    requests.push({
      updateTextStyle: {
        objectId: titleId,
        style: {
          fontFamily: 'Outfit',
          fontSize: { magnitude: 26, unit: 'PT' },
          bold: true,
          foregroundColor: { opaqueColor: { rgbColor: COLORS.white } },
        },
        fields: 'fontFamily,fontSize,bold,foregroundColor',
      },
    });

    const highlightStart = slide.titlePrefix.length;
    const highlightEnd = highlightStart + slide.titleHighlight.length;
    if (highlightEnd > highlightStart) {
      requests.push({
        updateTextStyle: {
          objectId: titleId,
          textRange: {
            type: 'FIXED_RANGE',
            startIndex: highlightStart,
            endIndex: highlightEnd,
          },
          style: {
            foregroundColor: { opaqueColor: { rgbColor: COLORS.red } },
          },
          fields: 'foregroundColor',
        },
      });
    }

    requests.push({
      createShape: {
        objectId: subtitleId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideObjId,
          size: {
            width: { magnitude: 640 * PT, unit: 'EMU' },
            height: { magnitude: 36 * PT, unit: 'EMU' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 40 * PT,
            translateY: 100 * PT,
            unit: 'EMU',
          },
        },
      },
    });
    requests.push({
      insertText: { objectId: subtitleId, text: slide.subtitle },
    });
    requests.push({
      updateTextStyle: {
        objectId: subtitleId,
        style: {
          fontFamily: 'Plus Jakarta Sans',
          fontSize: { magnitude: 13, unit: 'PT' },
          foregroundColor: { opaqueColor: { rgbColor: COLORS.sky } },
        },
        fields: 'fontFamily,fontSize,foregroundColor',
      },
    });

    requests.push({
      createShape: {
        objectId: bodyBoxId,
        shapeType: 'ROUND_RECTANGLE',
        elementProperties: {
          pageObjectId: slideObjId,
          size: {
            width: { magnitude: 640 * PT, unit: 'EMU' },
            height: { magnitude: 205 * PT, unit: 'EMU' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 40 * PT,
            translateY: 146 * PT,
            unit: 'EMU',
          },
        },
      },
    });
    requests.push({
      updateShapeProperties: {
        objectId: bodyBoxId,
        shapeProperties: {
          shapeBackgroundFill: {
            solidFill: { color: { rgbColor: COLORS.surface } },
          },
          outline: {
            outlineFill: {
              solidFill: { color: { rgbColor: COLORS.sky }, alpha: 0.2 },
            },
            weight: { magnitude: 1, unit: 'PT' },
          },
        },
        fields: 'shapeBackgroundFill.solidFill.color,outline',
      },
    });
    requests.push({
      insertText: {
        objectId: bodyBoxId,
        text: slide.exportBullets.map((b) => `•  ${b}`).join('\n\n'),
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: bodyBoxId,
        style: {
          fontFamily: 'Plus Jakarta Sans',
          fontSize: { magnitude: 14, unit: 'PT' },
          foregroundColor: { opaqueColor: { rgbColor: COLORS.white } },
        },
        fields: 'fontFamily,fontSize,foregroundColor',
      },
    });

    requests.push({
      createShape: {
        objectId: footerId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideObjId,
          size: {
            width: { magnitude: 640 * PT, unit: 'EMU' },
            height: { magnitude: 22 * PT, unit: 'EMU' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 40 * PT,
            translateY: 368 * PT,
            unit: 'EMU',
          },
        },
      },
    });
    requests.push({
      insertText: {
        objectId: footerId,
        text: `${PRESENTATION_META.institution}  ·  ${PRESENTATION_META.department}  ·  ${PRESENTATION_META.supervisor}`,
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: footerId,
        style: {
          fontFamily: 'Plus Jakarta Sans',
          fontSize: { magnitude: 9.5, unit: 'PT' },
          foregroundColor: { opaqueColor: { rgbColor: COLORS.sky } },
        },
        fields: 'fontFamily,fontSize,foregroundColor',
      },
    });
  }

  const batchRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!batchRes.ok) {
    const errBody = await batchRes.text();
    throw new Error(
      `Erreur lors de l'ajout des diapositives (${batchRes.status}) : ${errBody}`
    );
  }

  return {
    presentationId,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    slideCount: SLIDES_DATA.length,
  };
}
