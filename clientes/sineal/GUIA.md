# Guia do cliente: SINEAL

Baseado nas peças de 22 e 23/12/2026 e na ficha do cliente. "A confirmar" = não verificado.
Este guia é público: nada de telefone, e-mail, nome de pessoa filmada ou informação interna.

## Quem é
- Sindicato dos Enfermeiros do Estado de Alagoas. Instagram: @sineal_alagoas. Site: sineal.com.br.
- Público: enfermeiras e enfermeiros de Alagoas; nos posts de saúde, também a população.
- Tom: o sindicato fala na 3ª pessoa, firme na defesa da categoria e acolhedor em datas. Dado concreto, sem inventar.
- Legenda: gancho na 1ª linha, texto curto, chamada para ação e no máximo 5 hashtags (#Sineal #Enfermagem + tema). Sem asteriscos, porque o Instagram não aceita negrito.

## Formatos
- Card e carrossel: 1080x1350. O carrossel tem 8 telas, feitas numa faixa única de 8640x1350 e depois cortadas.
- Vídeo, Reels e capa: 1080x1920.
- Zona segura da capa: a grade do perfil corta em 3:4. Título, rosto e logo ficam entre y=240 e y=1680.

## Identidade
- Card de recesso e vídeo: verde #00472a, limão #aeff00, coral #f0553f, branco.
- Carrossel e capa: fundo em degradê de verde (#148048) a limão (#b4e33c), amarelo #f6c544, coral #ee5340, branco #fbfff4.
- Card de matéria: verde #0b6b35, vermelho #e8102a no chapéu, cartão branco. É outro padrão, com modelo próprio.
- Fontes do carrossel, do recesso e da capa: Anton (títulos, caixa alta) e Montserrat (texto). O card de matéria usa Gotham Black e Sora.
- Logo: branca sobre verde ou foto, verde sobre fundo claro. Sobre foto, vai numa plaquinha verde. Nunca redesenhar.
  - Posição: alto à esquerda (recesso e capa), centro embaixo (telas 2 a 7 do carrossel).
- Título: muito grande, branco, com relevo e sombra verde embaixo. "UPAs" com o "s" minúsculo.
- Faixa: pílula amarela, levemente inclinada, texto verde-escuro. No carrossel: amarela para "Fato", coral para "Fake".
- Ilustração: 2D granulada, formas simples, cores fortes, SEM contorno. Uma fita dourada liga as telas.

## Aprovado
- Card de recesso v6: fundo limão, árvore de Natal ilustrada e folhinha com a data de retorno.
- Carrossel mpox, opção A: volume, relevo e fundo verde, no estilo das referências de campanha do gov.br.
- Capa com cena real da vistoria, título grande, faixa amarela e UPA ilustrada. O usuário pediu depois só para embaçar um rosto.

## Não gostou
- Ilustração com contorno ("péssimas").
- Pessoa realista feita por IA no carrossel. Trocada por enfermeira ilustrada.
- 3D: não é muito fã. Aceita alguns objetos, nunca pessoas.
- Rosto em destaque na capa do vídeo: prefere a cena do acontecimento.
- Texto ou elemento por cima do rosto de alguém no vídeo.
- Gancho com assunto demais: no vídeo da vistoria, ficou só "fizemos uma vistoria nas UPAs", sem a parte da regulação.

## Como as peças são feitas
1. Escrever em HTML/CSS, gerado por script Python.
2. Gerar as ilustrações no Canva: "grainy flat illustration, no outlines, not 3D", um objeto, fundo liso, sem texto. Exportar e recortar com OpenCV.
3. Fotografar a página com Playwright. No carrossel, cortar a faixa em 8 com ffmpeg.
4. Abrir cada arte e conferir texto, sobreposição e corte 3:4 antes de entregar.
5. Entregar o arquivo para baixar, já com a legenda. Fazer capa para o vídeo sem esperar pedido.
- Vídeo: legenda animada, faixas, efeitos sonoros discretos e fechamento com a vinheta oficial do sindicato.

## Cuidados com pessoas
- Rosto de paciente sempre desfocado. Profissional sem autorização confirmada: perguntar ou embaçar.
- Foto melhorada por IA: comparar com o original, porque ela pode mudar rostos e inventar detalhes.
- Não colocar ninguém em lugar ou situação que não aconteceu.
- Informação de saúde: fonte oficial e validação da diretoria antes de postar.
- Data, horário, local, cargo e contato: só com confirmação.

## Peças e arquivos
Tudo no repositório privado `juaonlucas/ascom-nuvem`, ramo `sineal-artes-dez2026`, pasta `clientes/sineal/`. A ficha completa é `clientes/SINEAL.md`, no mesmo repositório.
- Card de convocação (previdência): `final/sineal_card_convocacao_previdencia.png`. Usa o modelo antigo; não repetir.
- Card de recesso: `final/sineal_card_recesso.png`.
- Carrossel "Fake ou fato?" sobre mpox: `final/sineal_mpox_1.png` a `sineal_mpox_8.png`.
- Capa "Vistoria das UPAs": `final/sineal_capa_video.png`.
- Legendas em `legendas/`; editáveis em `mpox/` (`bash mpox/render.sh`).
- Vídeo da vistoria: não está no repositório, por causa do tamanho.

## A confirmar
- Se cada peça já foi publicada, e quem aprova na diretoria.
- Se o vídeo da vistoria deve ser refeito com a vinheta oficial.
