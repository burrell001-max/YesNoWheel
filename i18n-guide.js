window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.es = {
  intro: `<h2>Ruleta de Sí o No gratis y generador aleatorio sin registro</h2>
    <p>Esta es una ruleta de Sí o No y un generador aleatorio de Sí/No que se gira con un clic, además de una ruleta de decisiones personalizada para nombres, tareas, premios o cualquier otra cosa que necesites elegir. Es un sencillo girador de Sí o No por fuera y una ruleta de elección completa por dentro, con modo Sí/No/Quizás. Todo funciona en tu navegador: no hay nada que instalar ni cuenta que crear.</p>
    <p>Usa la pestaña Ruleta Sí/No para una respuesta rápida o cambia a Ruleta personalizada para crear tu propia lista. Las secciones siguientes explican cómo funciona cada parte antes de que gires.</p>`,
  howto: `<h2>Cómo usar la ruleta en cuatro pasos</h2>
    <ol>
      <li><b>Escribe la pregunta en el banner.</b> Que sea una sola decisión con dos respuestas y un plazo: «¿Debo tomar el tren temprano mañana?» mejor que «¿Debo organizar mi semana?». El título es editable, así que la ruleta puede mostrar la pregunta mientras giras.</li>
      <li><b>Elige la ruleta.</b> Quédate en la pestaña Sí/No para una respuesta o abre Ruleta personalizada y escribe, pega o importa las opciones. Cada opción puede llevar peso, imagen y color.</li>
      <li><b>Gira una vez.</b> Pulsa Girar, toca el centro de la ruleta o usa la barra espaciadora. El puntero marca el sector ganador y el resultado aparece en una ventana con el nombre de la opción.</li>
      <li><b>Quédate con el resultado o fija la regla para otro giro.</b> El modo Eliminación quita al ganador para que el siguiente giro no lo repita, el modo Acumulación cuenta victorias entre varios giros y la pestaña Resultados guarda un historial exportable en CSV.</li>
    </ol>
    <p>El primer giro es el que cuenta. Volver a girar porque la respuesta no te gusta convierte una decisión en una negociación contigo mismo, y ese es el bucle que la ruleta existe para romper.</p>`,
  decided: `<h2>Cómo se decide el giro</h2>
    <p>Cada giro elige primero el resultado y luego anima la ruleta hasta ese sector. La elección usa el generador aleatorio de tu navegador (<code>crypto.getRandomValues</code>), diseñado para dar resultados impredecibles, y solo recurre a una función aleatoria estándar si tu navegador no lo admite. La velocidad, la duración y la física del puntero son solo visuales: no cambian qué sector gana.</p>
    <p>En la ruleta Sí/No todos los sectores tienen la misma probabilidad. En una ruleta personalizada, una opción con peso 2 tiene el doble de probabilidad de ganar que una con peso 1, así que puedes crear una ruleta donde algunas opciones sean más probables a propósito.</p>`,
  maybe: `<h2>Ruleta Sí, No, Quizás y giros repetidos</h2>
    <p>La ruleta por defecto da un Sí o un No firme. Activa la tercera opción y se convierte en una ruleta Sí/No/Quizás, útil cuando «todavía no» es una respuesta justa, como en «¿Debo decidirlo mañana?». Con tres sectores iguales, cada respuesta tiene una probabilidad de uno entre tres en cada giro.</p>
    <p>Usa Sí/No cuando quieras que la ruleta zanje una pregunta y Sí/No/Quizás cuando quieras un empujón que deje espacio para pensar. Un «Quizás» ya es una señal: a menudo significa que la elección importa menos de lo que creías o que necesitas un dato más.</p>
    <p>También puedes girar hasta cinco ruletas a la vez para obtener un recuento en lugar de un solo resultado, por ejemplo haciendo la misma pregunta cinco veces y quedándote con la mayoría. El marcador cuenta cada resultado y la pestaña Resultados guarda un historial exportable en CSV.</p>`,
  fifty: `<h2>¿La ruleta Sí o No es realmente 50/50?</h2>
    <p>Sí. Como generador aleatorio de Sí/No, es justa. La ruleta tiene dos sectores del mismo tamaño y cada giro elige uno con un 50 % de probabilidad usando el generador seguro de tu navegador. El resultado no depende de dónde se detuvo la última vez, de la fuerza del clic ni de la duración del giro.</p>
    <p>Cada giro es independiente, así que los resultados pasados no cambian el siguiente. Las rachas existen: cinco «Sí» seguidos aparecen aproximadamente una vez cada 32 secuencias de cinco giros. Es aleatoriedad normal, no una señal de que la ruleta esté rota ni de que «toque» un No. Si quieres probabilidades desiguales a propósito, crea una ruleta personalizada y asigna más peso a una opción.</p>`,
  coin: `<h2>Ruleta Sí/No frente a lanzar una moneda</h2>
    <p>Una moneda y una ruleta Sí/No dan una respuesta 50/50, así que para una decisión rápida sirven las dos. La ruleta añade cosas que la moneda no puede.</p>
    <ul>
      <li><b>Más de dos resultados.</b> Añade Quizás o cambia a una ruleta personalizada con las opciones que quieras.</li>
      <li><b>Probabilidades ponderadas.</b> Haz que una respuesta sea más probable cuando un 50/50 puro no es lo que buscas.</li>
      <li><b>Un registro visible.</b> El marcador y el historial muestran lo que ha salido, lo que resuelve el «¿qué dijo la última vez?».</li>
      <li><b>Una pantalla compartida.</b> Un grupo puede ver la misma ruleta en un proyector o un móvil, y puedes compartirla con un enlace.</li>
    </ul>
    <p>Una moneda es más rápida si la tienes en el bolsillo. La ruleta es mejor cuando quieres que un grupo vea la decisión, guardar un registro o ir más allá de Sí y No.</p>`,
  custom: `<h2>Crea una ruleta personalizada</h2>
    <p>Abre la pestaña Ruleta personalizada para introducir tus opciones. Puedes escribirlas una a una o pegar una lista completa en la vista de texto, con una opción por línea o con un peso y un nombre separados por una coma. Cada opción puede tener su color, imagen y peso, y puedes ocultar, duplicar, eliminar o arrastrar para reordenar.</p>
    <ul>
      <li><b>Importar y exportar:</b> carga una lista desde CSV, TXT o JSON y exporta tu lista o el historial al terminar.</li>
      <li><b>Modo Eliminación:</b> retira cada ganador después de elegirlo, para que todos participen exactamente una vez. Ideal para asientos, orden de presentaciones y turnos de tareas.</li>
      <li><b>Modo Acumulación:</b> mantén una clasificación en vivo de cuántas veces gana cada opción.</li>
      <li><b>Opciones misteriosas:</b> oculta los nombres en la ruleta o el resultado hasta revelarlo, para crear suspense en un grupo.</li>
      <li><b>Mezclar, ordenar y buscar</b> ayudan a manejar listas largas.</li>
    </ul>`,
  settings: `<h2>Ajustes y presentar a un grupo</h2>
    <p>Abre Ajustes para cambiar la duración del giro (de 1 a 15 segundos), la velocidad inicial, si gira lentamente mientras espera y si suenan el tic, la victoria o el confeti. Puedes cambiar entre tema claro y oscuro, elegir una paleta de colores y editar el título y la descripción de la ruleta.</p>
    <p>El modo presentación a pantalla completa elimina el resto de la página, ideal para un proyector de clase o una pantalla compartida. Pulsa Espacio o Intro para girar y Esc para salir de la pantalla completa.</p>`,
  share: `<h2>Comparte o incrusta tu ruleta</h2>
    <p>Usa el botón Compartir para copiar un enlace que contiene tu ruleta. La lista se guarda en el propio enlace, así que quien lo abra ve la misma ruleta sin necesidad de cuenta. Si tienes una web o una página de clase, también puedes copiar un fragmento iframe e incrustar la ruleta directamente.</p>`,
  stream: `<h2>Usa la ruleta en directo o en clase</h2>
    <p>Como la ruleta es una página web normal, puedes mostrarla a una audiencia sin instalar nada. Para un directo, añade la página como fuente de navegador en OBS o Streamlabs y usa la opción Interactuar para pulsar Girar. Para una clase o reunión, ábrela a pantalla completa en un proyector o pantalla compartida.</p>
    <p>Activa el modo Misterio para ocultar el resultado hasta revelarlo, y deja el confeti y los sonidos para un momento más animado. Si necesitas siempre las mismas opciones, crea la ruleta una vez, copia el enlace y reutilízalo.</p>`,
  languages: `<h2>Diez idiomas</h2>
    <p>La ruleta está disponible en inglés, español, francés, alemán, portugués, italiano, japonés, coreano, chino y árabe, con diseño de derecha a izquierda para el árabe. Elige un idioma según tu navegador, recuerda tu elección y puedes cambiarlo en cualquier momento desde el menú o añadiendo <code>?lang=</code> y un código de idioma a la dirección.</p>`,
  privacy: `<h2>Privacidad: qué se queda en tu dispositivo</h2>
    <p>Tus listas, ajustes e historial se guardan en tu propio navegador y no se envían a ningún servidor, y la ruleta sigue funcionando sin conexión una vez cargada la página. Consulta la <a href="privacy.html">Política de privacidad</a> y la <a href="cookies.html">Política de cookies</a> para saber más sobre analítica y cookies en este sitio.</p>`,
  uses: `<h2>Buenos usos para una ruleta Sí o No</h2>
    <p>La ruleta funciona mejor para decisiones pequeñas en las que cualquiera de las dos respuestas vale:</p>
    <ul class="pills"><li>¿Cenamos fuera hoy?</li><li>¿Voy al gimnasio?</li><li>¿Un capítulo más?</li><li>¿Pruebo algo nuevo?</li><li>¿Empiezo la partida?</li></ul>
    <h3>Aulas y equipos</h3><p>Decide quién responde, si se juega otra ronda o el orden de presentaciones con el modo Eliminación, para que nadie salga dos veces.</p>
    <h3>Juegos de fiesta y directos</h3><p>Gira para decidir si un jugador acepta el reto, responde la pregunta o pasa el turno. Usa el modo Misterio para crear suspense en la audiencia.</p>
    <h3>Desempatar</h3><p>Cuando dos opciones están cerca y de verdad no puedes elegir, un giro termina el debate. Fíjate en cómo te sientes con el resultado, porque tu reacción suele ser información útil.</p>`,
  tips: `<h2>Consejos para una mejor respuesta</h2>
    <h3>Haz una pregunta clara</h3><p>«¿Cocino esta noche?» funciona mejor que «¿Qué hago esta noche?». Tanto Sí como No deben ser respuestas reales y aceptables.</p>
    <h3>Fija tu regla antes de girar</h3><p>Decide de antemano si el primer resultado es definitivo o si irás al mejor de tres. Sin regla es fácil seguir girando hasta oír lo que querías.</p>
    <h3>Observa tu reacción</h3><p>Si la ruleta dice No y te decepciona, has aprendido lo que querías. Puedes seguir a la ruleta o a esa sensación.</p>
    <h3>Mantén el riesgo bajo</h3><p>No uses un resultado aleatorio para decisiones de salud, seguridad, dinero o legales. Para eso, usa información fiable y un profesional cualificado.</p>
    <p>¿Quieres la versión larga? <a href="post-how-to-use-a-yes-no-wheel.html">Cómo usar una ruleta Sí o No</a> explica cómo escribir la pregunta y probar ambas respuestas antes de girar.</p>`,
  faq: `<h2>Preguntas frecuentes</h2>
    <details><summary>¿La ruleta Sí o No es aleatoria?</summary><p>Sí. Cada giro elige el resultado al azar con el generador seguro de tu navegador y luego la ruleta se anima hasta ese sector. La animación no influye en el resultado.</p></details>
    <details><summary>¿Es realmente 50/50?</summary><p>Sí. Tiene dos sectores iguales y cada giro da a cada respuesta la misma probabilidad. Los resultados anteriores no afectan al siguiente.</p></details>
    <details><summary>¿En qué se diferencia de lanzar una moneda?</summary><p>Ambas dan una respuesta 50/50. La ruleta además permite añadir Quizás, ponderar probabilidades, guardar historial y mostrar la decisión a un grupo en una pantalla.</p></details>
    <details><summary>¿Puedo usar la ruleta en directo?</summary><p>Sí. Añade la página como fuente de navegador en OBS o Streamlabs y usa Interactuar para pulsar Girar. La pantalla completa también va bien en clase y en reuniones.</p></details>
    <details><summary>¿Puedo girar más de una vez para la misma pregunta?</summary><p>Puedes girar todo lo que quieras. Para una decisión más justa, elige la regla antes, como aceptar el primer giro o ir al mejor de tres.</p></details>
    <details><summary>¿Puedo hacer que unas opciones sean más probables?</summary><p>Sí, en la Ruleta personalizada. Da más peso a una opción y ocupará más espacio y ganará más a menudo.</p></details>
    <details><summary>¿Puedo usar mis propios nombres o una lista de un archivo?</summary><p>Sí. Escribe o pega opciones, o importa un archivo CSV, TXT o JSON. También puedes añadir color o imagen a cada opción.</p></details>
    <details><summary>¿Debo usarla para decisiones importantes?</summary><p>No. Está pensada para diversión y decisiones de bajo riesgo. Para asuntos serios, usa buena información y asesoramiento profesional.</p></details>
    <details><summary>¿Funciona sin conexión y mis datos son privados?</summary><p>Una vez cargada la página, funciona en tu navegador. Tus listas, ajustes e historial se quedan en tu dispositivo.</p></details>
    <details><summary>¿Es un generador gratuito de girar la ruleta?</summary><p>Sí. Además de la ruleta Sí o No, puedes crear una ruleta personalizada o usar ruletas listas para nombres, números, comida y colores. Todas son gratis y sin registro.</p></details>
    <details><summary>¿Qué es un generador de sí o no?</summary><p>Un generador de sí o no te da una respuesta aleatoria de sí o no. Esta ruleta lo hace girando: haz una pregunta, pulsa girar y obtén un resultado 50/50. Cambia a la ruleta sí/no/quizás para una tercera respuesta.</p></details>
    <details><summary>¿Cuesta algo?</summary><p>No. La ruleta es gratis y no necesita cuenta.</p></details>`,
  more: `<h2>Más generadores de girar la ruleta</h2>
    <p>Además de Sí o No, este sitio es un generador gratuito de ruletas para cualquier lista. Elige la que encaje y edítala antes de girar:</p>
    <ul>
      <li><a href="custom-picker-wheel.html">Ruleta personalizada</a>: tus propias opciones, colores, pesos e imágenes.</li>
      <li><a href="random-name-picker.html">Ruleta de nombres</a>: elige un nombre al azar para clases, sorteos y equipos.</li>
      <li><a href="random-number-generator.html">Ruleta de números</a>: elige un número del 1 al 20 o de tu propio rango.</li>
      <li><a href="random-food-picker.html">Ruleta de comida</a>: decide qué comer.</li>
      <li><a href="random-color-generator.html">Ruleta de colores</a>: elige un color al azar para arte, manualidades y juegos.</li>
    </ul>
    <p>Ver <a href="tools.html">todas las herramientas</a>.</p>`,
  contact: `<h2>Cuéntanos qué piensas</h2>
    <p>¿Encontraste un fallo o tienes una idea? <a href="contact.html">Envíanos un mensaje</a> y lo revisaremos.</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.fr = {
  intro: `<h2>Roue Oui ou Non gratuite et générateur aléatoire sans inscription</h2>
    <p>Voici une roue Oui ou Non et un générateur aléatoire Oui/Non qui se lancent en un clic, avec en plus une roue de décision personnalisée pour des noms, des tâches, des prix ou tout ce que vous devez départager. Simple roue Oui/Non en surface, elle cache une véritable roue de choix, dont un mode Oui/Non/Peut-être. Tout tourne dans votre navigateur : rien à installer, aucun compte à créer.</p>
    <p>Utilisez l’onglet Roue Oui/Non pour une réponse rapide, ou passez à Roue personnalisée pour créer votre propre liste. Les sections ci-dessous expliquent le fonctionnement de chaque partie avant que vous ne tourniez.</p>`,
  howto: `<h2>Utiliser la roue en quatre étapes</h2>
    <ol>
      <li><b>Écrivez la question dans le bandeau.</b> Une seule décision, deux réponses et un délai : « Dois-je prendre le train tôt demain ? » plutôt que « Dois-je organiser ma semaine ? ». Le titre est modifiable, la roue peut donc afficher la question pendant le tirage.</li>
      <li><b>Choisissez la roue.</b> Restez sur l’onglet Oui/Non pour une réponse, ou ouvrez Roue personnalisée et saisissez, collez ou importez vos options. Chaque option peut avoir un poids, une image et une couleur.</li>
      <li><b>Tournez une fois.</b> Appuyez sur Tourner, touchez le centre de la roue ou utilisez la barre d’espace. Le pointeur désigne la part gagnante et le résultat s’affiche dans une fenêtre avec le nom de l’option.</li>
      <li><b>Gardez le résultat ou fixez la règle d’un autre tour.</b> Le mode Élimination retire le gagnant pour que le tour suivant ne le répète pas, le mode Cumul compte les victoires sur plusieurs tours et l’onglet Résultats garde un historique exportable en CSV.</li>
    </ol>
    <p>Le premier tour est celui qui compte. Relancer parce que la réponse déplaît transforme une décision en négociation avec soi-même : c’est précisément la boucle que la roue doit briser.</p>`,
  decided: `<h2>Comment le résultat est décidé</h2>
    <p>Chaque tour choisit d’abord le résultat, puis anime la roue jusqu’à cette part. Le tirage utilise le générateur aléatoire de votre navigateur (<code>crypto.getRandomValues</code>), conçu pour être imprévisible, et ne se rabat sur une fonction aléatoire standard que si votre navigateur ne le prend pas en charge. La vitesse, la durée et la physique du pointeur sont purement visuelles : elles ne changent pas la part gagnante.</p>
    <p>Sur la roue Oui/Non, toutes les parts ont la même chance. Sur une roue personnalisée, une option de poids 2 a deux fois plus de chances de gagner qu’une option de poids 1 : vous pouvez donc rendre certains choix volontairement plus probables.</p>`,
  maybe: `<h2>Roue Oui, Non, Peut-être et tours répétés</h2>
    <p>La roue par défaut donne un Oui ou un Non ferme. Activez la troisième option et elle devient une roue Oui/Non/Peut-être, utile quand « pas encore » est une réponse honnête, par exemple « Dois-je décider demain ? ». Avec trois parts égales, chaque réponse a une chance sur trois à chaque tour.</p>
    <p>Utilisez Oui/Non pour trancher une question, et Oui/Non/Peut-être pour un coup de pouce qui laisse place à la réflexion. Un « Peut-être » est déjà un signal : souvent, le choix compte moins que prévu, ou il manque une information.</p>
    <p>Vous pouvez aussi lancer jusqu’à cinq roues à la fois pour obtenir un décompte plutôt qu’un seul résultat, par exemple en posant cinq fois la même question et en suivant la majorité. Le tableau des scores compte chaque résultat et l’onglet Résultats garde un historique exportable en CSV.</p>`,
  fifty: `<h2>La roue Oui ou Non est-elle vraiment 50/50 ?</h2>
    <p>Oui. Comme générateur aléatoire Oui/Non, elle est équitable. La roue a deux parts de taille égale et chaque tour en choisit une avec une probabilité de 50 %, via le générateur sécurisé de votre navigateur. Le résultat ne dépend ni de l’arrêt précédent, ni de la force du clic, ni de la durée du tour.</p>
    <p>Chaque tour est indépendant : les résultats passés ne modifient pas le suivant. Les séries existent : cinq « Oui » d’affilée surviennent environ une fois sur 32 séquences de cinq tours. C’est une fluctuation normale, pas une roue cassée ni un « Non en retard ». Pour des probabilités inégales assumées, créez une roue personnalisée et donnez plus de poids à une option.</p>`,
  coin: `<h2>Roue Oui/Non ou pile ou face</h2>
    <p>Pile ou face et roue Oui/Non donnent tous deux une réponse 50/50 : pour une décision rapide, les deux conviennent. La roue ajoute ce qu’une pièce ne peut pas faire.</p>
    <ul>
      <li><b>Plus de deux issues.</b> Ajoutez Peut-être, ou passez à une roue personnalisée avec autant d’options que voulu.</li>
      <li><b>Probabilités pondérées.</b> Rendez une réponse plus probable quand un 50/50 strict ne convient pas.</li>
      <li><b>Une trace visible.</b> Le tableau des scores et l’historique montrent ce qui est sorti, ce qui règle le « c’était quoi la dernière fois ? ».</li>
      <li><b>Un écran partagé.</b> Un groupe peut regarder la même roue sur un vidéoprojecteur ou un téléphone, et vous pouvez la partager par lien.</li>
    </ul>
    <p>Une pièce est plus rapide si vous en avez une dans la poche. La roue est meilleure quand un groupe doit voir la décision, quand il faut garder une trace ou dépasser Oui et Non.</p>`,
  custom: `<h2>Créer une roue personnalisée</h2>
    <p>Ouvrez l’onglet Roue personnalisée pour saisir vos options. Écrivez-les une par une ou collez une liste entière en vue texte, une option par ligne, ou un poids et un nom séparés par une virgule. Chaque option peut avoir sa couleur, son image et son poids, et vous pouvez masquer, dupliquer, supprimer ou glisser pour réordonner.</p>
    <ul>
      <li><b>Importer et exporter :</b> chargez une liste depuis un fichier CSV, TXT ou JSON, et exportez votre liste ou l’historique à la fin.</li>
      <li><b>Mode Élimination :</b> retire chaque gagnant après son tirage, pour que chacun passe exactement une fois. Idéal pour les places, l’ordre de passage et les tours de corvée.</li>
      <li><b>Mode Cumul :</b> gardez un classement en direct du nombre de victoires de chaque option.</li>
      <li><b>Options mystère :</b> cachez les noms sur la roue, ou le résultat jusqu’à la révélation, pour créer du suspense.</li>
      <li><b>Mélanger, trier et rechercher</b> aident à gérer les longues listes.</li>
    </ul>`,
  settings: `<h2>Paramètres et présentation à un groupe</h2>
    <p>Ouvrez Paramètres pour régler la durée du tour (1 à 15 secondes), la vitesse de départ, la rotation lente au repos, ainsi que les sons de cliquetis et de victoire ou les confettis. Vous pouvez passer du thème clair au thème sombre, choisir une palette et modifier le titre et la description de la roue.</p>
    <p>Le mode présentation en plein écran masque le reste de la page, parfait pour un vidéoprojecteur de classe ou un écran partagé. Appuyez sur Espace ou Entrée pour tourner, et sur Échap pour quitter le plein écran.</p>`,
  share: `<h2>Partager ou intégrer votre roue</h2>
    <p>Le bouton Partager copie un lien qui contient votre roue. La liste est stockée dans le lien lui-même : quiconque l’ouvre voit la même roue sans créer de compte. Si vous avez un site ou une page de classe, vous pouvez aussi copier un extrait iframe et intégrer la roue directement.</p>`,
  stream: `<h2>Utiliser la roue en direct ou en classe</h2>
    <p>Comme la roue est une page web classique, vous pouvez la montrer à un public sans rien installer. Pour un direct, ajoutez la page comme source navigateur dans OBS ou Streamlabs et utilisez l’option Interagir pour cliquer sur Tourner. Pour une classe ou une réunion, ouvrez-la en plein écran sur un vidéoprojecteur ou un écran partagé.</p>
    <p>Activez le mode Mystère pour cacher le résultat jusqu’à la révélation, et gardez confettis et sons pour un moment plus animé. Si vous avez besoin des mêmes options à chaque fois, créez la roue une fois, copiez le lien et réutilisez-le.</p>`,
  languages: `<h2>Dix langues</h2>
    <p>La roue est disponible en anglais, espagnol, français, allemand, portugais, italien, japonais, coréen, chinois et arabe, avec une mise en page de droite à gauche pour l’arabe. Elle choisit une langue selon votre navigateur, retient votre choix, et vous pouvez en changer à tout moment depuis le menu ou en ajoutant <code>?lang=</code> et un code de langue à l’adresse.</p>`,
  privacy: `<h2>Confidentialité : ce qui reste sur votre appareil</h2>
    <p>Vos listes, réglages et historiques sont enregistrés dans votre navigateur et ne sont envoyés à aucun serveur ; la roue continue de fonctionner hors ligne une fois la page chargée. Consultez la <a href="privacy.html">politique de confidentialité</a> et la <a href="cookies.html">politique de cookies</a> pour en savoir plus sur la mesure d’audience et les cookies de ce site.</p>`,
  uses: `<h2>Bons usages d’une roue Oui ou Non</h2>
    <p>La roue convient surtout aux petits choix où les deux réponses se valent :</p>
    <ul class="pills"><li>On dîne dehors ce soir ?</li><li>Je vais à la salle ?</li><li>Encore un épisode ?</li><li>J’essaie quelque chose de nouveau ?</li><li>Je lance la partie ?</li></ul>
    <h3>Classes et équipes</h3><p>Désignez qui répond, décidez d’un autre tour, ou fixez l’ordre de passage avec le mode Élimination pour que personne ne passe deux fois.</p>
    <h3>Soirées et streams</h3><p>Tournez pour savoir si un joueur relève le défi, répond à la question ou passe son tour. Utilisez le mode Mystère pour le suspense.</p>
    <h3>Départager</h3><p>Quand deux options se tiennent et que vous ne pouvez vraiment pas choisir, un tour met fin au débat. Observez votre réaction au résultat : elle est souvent une information utile.</p>`,
  tips: `<h2>Conseils pour une meilleure réponse</h2>
    <h3>Posez une question claire</h3><p>« Je cuisine ce soir ? » vaut mieux que « Qu’est-ce que je fais ce soir ? ». Oui comme Non doivent être des réponses réelles et acceptables.</p>
    <h3>Fixez votre règle avant de tourner</h3><p>Décidez à l’avance si le premier résultat est définitif ou si vous ferez un meilleur des trois. Sans règle, on continue facilement à tourner jusqu’à entendre ce qu’on veut.</p>
    <h3>Notez votre réaction</h3><p>Si la roue dit Non et que vous êtes déçu, vous avez appris ce que vous vouliez. Vous pouvez suivre la roue ou suivre ce ressenti.</p>
    <h3>Gardez les enjeux faibles</h3><p>N’utilisez pas un résultat aléatoire pour la santé, la sécurité, l’argent ou le droit. Pour cela, appuyez-vous sur des informations fiables et un professionnel qualifié.</p>
    <p>Envie de la version longue ? <a href="post-how-to-use-a-yes-no-wheel.html">Comment utiliser une roue Oui ou Non</a> explique comment écrire la question et tester les deux réponses avant de tourner.</p>`,
  faq: `<h2>Questions fréquentes</h2>
    <details><summary>La roue Oui ou Non est-elle aléatoire ?</summary><p>Oui. Chaque tour tire le résultat au hasard avec le générateur sécurisé du navigateur, puis la roue s’anime jusqu’à cette part. L’animation n’influence pas le résultat.</p></details>
    <details><summary>Est-elle vraiment 50/50 ?</summary><p>Oui. La roue a deux parts égales et chaque tour donne la même chance à chaque réponse. Les résultats précédents n’affectent pas le suivant.</p></details>
    <details><summary>Quelle différence avec pile ou face ?</summary><p>Les deux donnent une réponse 50/50. La roue permet en plus d’ajouter Peut-être, de pondérer les chances, de garder un historique et de montrer la décision à un groupe sur un écran.</p></details>
    <details><summary>Puis-je utiliser la roue en direct ?</summary><p>Oui. Ajoutez la page comme source navigateur dans OBS ou Streamlabs et utilisez Interagir pour cliquer sur Tourner. Le plein écran convient aussi aux classes et aux réunions.</p></details>
    <details><summary>Puis-je tourner plusieurs fois pour la même question ?</summary><p>Autant que vous voulez. Pour une décision plus équitable, fixez la règle avant, par exemple accepter le premier tour ou faire un meilleur des trois.</p></details>
    <details><summary>Puis-je rendre certaines options plus probables ?</summary><p>Oui, sur la Roue personnalisée. Donnez un poids plus élevé à une option : elle occupe une plus grande part et gagne plus souvent.</p></details>
    <details><summary>Puis-je utiliser mes propres noms ou une liste importée ?</summary><p>Oui. Saisissez ou collez des options, ou importez un fichier CSV, TXT ou JSON. Vous pouvez aussi ajouter une couleur ou une image à chaque option.</p></details>
    <details><summary>Faut-il l’utiliser pour des décisions importantes ?</summary><p>Non. Elle est pensée pour le plaisir et les choix à faible enjeu. Pour les sujets sérieux, fiez-vous à de bonnes informations et à un professionnel.</p></details>
    <details><summary>Fonctionne-t-elle hors ligne et mes données sont-elles privées ?</summary><p>Une fois la page chargée, elle tourne dans votre navigateur. Vos listes, réglages et historiques restent sur votre appareil.</p></details>
    <details><summary>Est-ce un générateur de roue gratuit ?</summary><p>Oui. En plus de la roue Oui ou Non, vous pouvez créer une roue personnalisée ou utiliser des roues prêtes pour les noms, les nombres, la nourriture et les couleurs. Toutes sont gratuites et sans inscription.</p></details>
    <details><summary>Qu’est-ce qu’un générateur Oui ou Non ?</summary><p>Un générateur Oui ou Non donne une réponse aléatoire. Cette roue le fait en tournant : posez une question, lancez la roue et obtenez un résultat 50/50. Passez à la roue Oui/Non/Peut-être pour une troisième réponse.</p></details>
    <details><summary>Est-ce payant ?</summary><p>Non. La roue est gratuite et ne demande aucun compte.</p></details>`,
  more: `<h2>D’autres générateurs de roue</h2>
    <p>Au-delà de Oui ou Non, ce site est un générateur gratuit de roues pour n’importe quelle liste. Choisissez celle qui convient et modifiez-la avant de tourner :</p>
    <ul>
      <li><a href="custom-picker-wheel.html">Roue personnalisée</a> : vos options, couleurs, poids et images.</li>
      <li><a href="random-name-picker.html">Roue de noms</a> : tirez un nom au hasard pour les classes, tombolas et équipes.</li>
      <li><a href="random-number-generator.html">Roue de nombres</a> : tirez un nombre de 1 à 20 ou de votre propre plage.</li>
      <li><a href="random-food-picker.html">Roue de nourriture</a> : décidez quoi manger.</li>
      <li><a href="random-color-generator.html">Roue de couleurs</a> : tirez une couleur au hasard pour l’art, les loisirs créatifs et les jeux.</li>
    </ul>
    <p>Voir <a href="tools.html">tous les outils</a>.</p>`,
  contact: `<h2>Dites-nous ce que vous pensez</h2>
    <p>Un bug ou une idée ? <a href="contact.html">Envoyez-nous un message</a> et nous y regarderons.</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.de = {
  intro: `<h2>Kostenloses Ja-oder-Nein-Rad und Zufallsgenerator ohne Anmeldung</h2>
    <p>Das ist ein kostenloses Ja-oder-Nein-Rad und ein Zufallsgenerator für Ja/Nein, den du mit einem Klick drehst – dazu ein vollwertiges Entscheidungsrad für Namen, Aufgaben, Preise oder alles andere, was du auswählen musst. Oben ein einfacher Ja/Nein-Dreher, darunter ein vollwertiges Auswahlrad inklusive Ja/Nein/Vielleicht-Modus. Alles läuft in deinem Browser: nichts zu installieren, kein Konto nötig.</p>
    <p>Nutze den Tab Ja/Nein-Rad für eine schnelle Antwort oder wechsle zu Eigenes Rad, um deine eigene Liste zu bauen. Die Abschnitte unten erklären, wie jeder Teil funktioniert, bevor du drehst.</p>`,
  howto: `<h2>So nutzt du das Rad in vier Schritten</h2>
    <ol>
      <li><b>Schreib die Frage in das Banner.</b> Eine Entscheidung, zwei Antworten und ein Zeitrahmen: „Soll ich morgen den frühen Zug nehmen?“ statt „Soll ich meine Woche sortieren?“. Der Titel ist editierbar, das Rad kann die Frage also beim Drehen anzeigen.</li>
      <li><b>Wähle das Rad.</b> Bleib im Tab Ja/Nein für eine Antwort oder öffne Eigenes Rad und tippe, füge ein oder importiere deine Optionen. Jeder Eintrag kann Gewicht, Bild und Farbe tragen.</li>
      <li><b>Dreh einmal.</b> Drücke Drehen, tippe auf die Mitte des Rads oder nutze die Leertaste. Der Zeiger markiert das Gewinnerfeld, das Ergebnis erscheint in einem Fenster mit dem Namen der Option.</li>
      <li><b>Behalte das Ergebnis oder leg die Regel für eine weitere Drehung fest.</b> Der Modus Ausscheiden entfernt den Gewinner, damit die nächste Drehung ihn nicht wiederholt, Zählen summiert Siege über mehrere Drehungen, und der Tab Ergebnisse führt einen Verlauf, den du als CSV exportieren kannst.</li>
    </ol>
    <p>Die erste Drehung zählt. Noch einmal zu drehen, weil die Antwort nicht passt, macht aus einer Entscheidung eine Verhandlung mit dir selbst – genau die Schleife, die das Rad beenden soll.</p>`,
  decided: `<h2>So wird die Drehung entschieden</h2>
    <p>Jede Drehung wählt zuerst das Ergebnis und animiert das Rad dann bis zu diesem Feld. Die Auswahl nutzt den Zufallsgenerator deines Browsers (<code>crypto.getRandomValues</code>), der für unvorhersehbare Werte ausgelegt ist, und greift nur dann auf eine Standard-Zufallsfunktion zurück, wenn dein Browser ihn nicht unterstützt. Geschwindigkeit, Dauer und Physik des Zeigers sind reine Optik: Sie ändern nicht, welches Feld gewinnt.</p>
    <p>Beim Ja/Nein-Rad hat jedes Feld die gleiche Chance. Bei einem eigenen Rad gewinnt ein Eintrag mit Gewicht 2 doppelt so oft wie einer mit Gewicht 1 – so kannst du bewusst wahrscheinlichere Optionen einbauen.</p>`,
  maybe: `<h2>Ja-Nein-Vielleicht-Rad und wiederholte Drehungen</h2>
    <p>Das Standardrad gibt ein klares Ja oder Nein. Aktiviere die dritte Option, wird es ein Ja/Nein/Vielleicht-Rad – passend, wenn „noch nicht“ eine ehrliche Antwort ist, etwa bei „Soll ich das morgen entscheiden?“. Bei drei gleich großen Feldern hat jede Antwort pro Drehung eine Chance von einem Drittel.</p>
    <p>Nutze Ja/Nein, wenn das Rad eine Frage klären soll, und Ja/Nein/Vielleicht, wenn du einen Anstoß mit Denkraum möchtest. Ein „Vielleicht“ ist schon ein Signal: Oft ist die Wahl weniger wichtig als gedacht oder es fehlt noch eine Information.</p>
    <p>Du kannst auch bis zu fünf Räder gleichzeitig drehen, um eine Auszählung statt eines einzelnen Ergebnisses zu bekommen – etwa dieselbe Frage fünfmal stellen und der Mehrheit folgen. Die Anzeigetafel zählt jedes Ergebnis, und der Tab Ergebnisse führt einen exportierbaren Verlauf.</p>`,
  fifty: `<h2>Ist das Ja-oder-Nein-Rad wirklich 50/50?</h2>
    <p>Ja. Als Zufallsgenerator für Ja/Nein ist es fair. Das Rad hat zwei gleich große Felder, und jede Drehung wählt eines mit 50 % Chance über den sicheren Zufallsgenerator deines Browsers. Das Ergebnis hängt nicht davon ab, wo das Rad zuletzt stand, wie stark du klickst oder wie lange es dreht.</p>
    <p>Jede Drehung ist unabhängig, frühere Ergebnisse ändern die nächste nicht. Serien kommen trotzdem vor: Fünfmal Ja hintereinander erscheint etwa einmal in 32 Folgen von fünf Drehungen. Das ist normale Zufälligkeit, kein kaputtes Rad und kein „fälliges“ Nein. Wenn du absichtlich ungleiche Chancen willst, baue ein eigenes Rad und gib einem Eintrag mehr Gewicht.</p>`,
  coin: `<h2>Ja-oder-Nein-Rad oder Münzwurf</h2>
    <p>Münzwurf und Ja/Nein-Rad liefern beide eine 50/50-Antwort, für eine schnelle Entscheidung taugen also beide. Das Rad kann einiges, was eine Münze nicht kann.</p>
    <ul>
      <li><b>Mehr als zwei Ergebnisse.</b> Füge Vielleicht hinzu oder wechsle zu einem eigenen Rad mit beliebig vielen Optionen.</li>
      <li><b>Gewichtete Chancen.</b> Mach eine Antwort wahrscheinlicher, wenn ein striktes 50/50 nicht passt.</li>
      <li><b>Ein sichtbarer Verlauf.</b> Anzeigetafel und Verlauf zeigen, was das Rad gewählt hat – das klärt „Was stand da letztes Mal?“.</li>
      <li><b>Ein geteilter Bildschirm.</b> Eine Gruppe kann dasselbe Rad am Beamer oder Handy sehen, und du kannst es per Link teilen.</li>
    </ul>
    <p>Eine Münze ist schneller, wenn du eine in der Tasche hast. Das Rad ist besser, wenn eine Gruppe die Entscheidung sehen, ein Verlauf bleiben oder es über Ja und Nein hinausgehen soll.</p>`,
  custom: `<h2>Ein eigenes Auswahlrad bauen</h2>
    <p>Öffne den Tab Eigenes Rad, um eigene Einträge einzugeben. Tippe sie einzeln ein oder füge in der Textansicht eine ganze Liste ein, einen Eintrag pro Zeile oder Gewicht und Name durch ein Komma getrennt. Jeder Eintrag kann eigene Farbe, Bild und Gewicht haben; du kannst Einträge ausblenden, duplizieren, löschen oder per Ziehen umsortieren.</p>
    <ul>
      <li><b>Import und Export:</b> Lade eine Liste aus CSV, TXT oder JSON und exportiere deine Liste oder den Verlauf danach.</li>
      <li><b>Modus Ausscheiden:</b> Entferne jeden Gewinner nach der Auswahl, damit alle genau einmal dran sind. Passt zu Sitzplätzen, Vortragsreihenfolge und Aufgabenrotation.</li>
      <li><b>Modus Zählen:</b> Führe eine Live-Rangliste, wie oft jeder Eintrag gewonnen hat.</li>
      <li><b>Mystery-Optionen:</b> Blende die Namen auf dem Rad oder das Ergebnis bis zur Auflösung aus – für Spannung in der Gruppe.</li>
      <li><b>Mischen, sortieren und suchen</b> halten lange Listen übersichtlich.</li>
    </ul>`,
  settings: `<h2>Einstellungen und Präsentieren vor einer Gruppe</h2>
    <p>Öffne die Einstellungen, um die Drehdauer (1 bis 15 Sekunden), die Startgeschwindigkeit, die langsame Leerlaufdrehung sowie Tick- und Siegesound oder Konfetti zu ändern. Du kannst zwischen hellem und dunklem Design wechseln, eine Farbpalette wählen und Titel sowie Beschreibung des Rads bearbeiten.</p>
    <p>Der Vollbild-Präsentationsmodus blendet die übrige Seite aus – ideal für Beamer im Unterricht oder einen geteilten Bildschirm. Leertaste oder Enter dreht, Esc verlässt das Vollbild.</p>`,
  share: `<h2>Rad teilen oder einbetten</h2>
    <p>Mit der Schaltfläche Teilen kopierst du einen Link, der dein Rad enthält. Die Liste steckt im Link selbst, wer ihn öffnet, sieht dasselbe Rad ohne Konto. Wenn du eine Website oder Klassenseite hast, kannst du auch einen iframe-Schnipsel kopieren und das Rad direkt einbetten.</p>`,
  stream: `<h2>Das Rad im Stream oder im Unterricht nutzen</h2>
    <p>Weil das Rad eine normale Webseite ist, kannst du es ohne Installation einem Publikum zeigen. Für einen Livestream füge die Seite in OBS oder Streamlabs als Browser-Quelle hinzu und nutze Interagieren, um auf Drehen zu klicken. Für Unterricht oder Meeting öffne sie im Vollbild auf Beamer oder geteiltem Bildschirm.</p>
    <p>Aktiviere den Mystery-Modus, um das Ergebnis bis zur Auflösung zu verbergen, und lass Konfetti und Sound für einen lebhafteren Moment an. Wenn du immer dieselben Optionen brauchst, baue das Rad einmal, kopiere den Link und verwende ihn wieder.</p>`,
  languages: `<h2>Zehn Sprachen</h2>
    <p>Das Rad gibt es auf Englisch, Spanisch, Französisch, Deutsch, Portugiesisch, Italienisch, Japanisch, Koreanisch, Chinesisch und Arabisch, mit Rechts-nach-links-Layout für Arabisch. Es wählt eine Sprache nach deinem Browser, merkt sich deine Wahl, und du kannst jederzeit über das Menü oder mit <code>?lang=</code> plus Sprachcode in der Adresse wechseln.</p>`,
  privacy: `<h2>Datenschutz: Was auf deinem Gerät bleibt</h2>
    <p>Deine Listen, Einstellungen und Verläufe werden in deinem Browser gespeichert und nicht an einen Server geschickt; nach dem Laden funktioniert das Rad auch offline. Details zu Analyse und Cookies findest du in der <a href="privacy.html">Datenschutzerklärung</a> und der <a href="cookies.html">Cookie-Richtlinie</a>.</p>`,
  uses: `<h2>Gute Einsatzmöglichkeiten für ein Ja-oder-Nein-Rad</h2>
    <p>Am besten passt das Rad zu kleinen Entscheidungen, bei denen beide Antworten in Ordnung sind:</p>
    <ul class="pills"><li>Heute auswärts essen?</li><li>Ins Fitnessstudio?</li><li>Noch eine Folge?</li><li>Etwas Neues ausprobieren?</li><li>Das Spiel starten?</li></ul>
    <h3>Klassenzimmer und Teams</h3><p>Bestimme, wer als Nächstes antwortet, ob eine weitere Runde gespielt wird, oder lege die Vortragsreihenfolge mit dem Modus Ausscheiden fest, damit niemand doppelt drankommt.</p>
    <h3>Partyspiele und Streams</h3><p>Dreh, um zu entscheiden, ob ein Spieler die Mutprobe macht, die Frage beantwortet oder aussetzt. Der Mystery-Modus sorgt für Spannung beim Publikum.</p>
    <h3>Gleichstand auflösen</h3><p>Wenn zwei Optionen nah beieinanderliegen und du wirklich nicht wählen kannst, beendet eine Drehung die Debatte. Achte auf dein Gefühl beim Ergebnis – deine Reaktion ist oft eine nützliche Information.</p>`,
  tips: `<h2>Tipps für eine bessere Antwort</h2>
    <h3>Stell eine klare Frage</h3><p>„Soll ich heute Abend kochen?“ funktioniert besser als „Was mache ich heute Abend?“. Sowohl Ja als auch Nein müssen echte, akzeptable Antworten sein.</p>
    <h3>Leg deine Regel vor der Drehung fest</h3><p>Entscheide vorher, ob das erste Ergebnis gilt oder ob du „Best of three“ spielst. Ohne Regel dreht man leicht weiter, bis das kommt, was man hören wollte.</p>
    <h3>Beobachte deine Reaktion</h3><p>Wenn das Rad Nein sagt und du enttäuscht bist, hast du gelernt, was du wolltest. Du kannst dem Rad oder diesem Gefühl folgen.</p>
    <h3>Halte die Einsätze klein</h3><p>Nutze Zufallsergebnisse nicht für Gesundheit, Sicherheit, Geld oder rechtliche Fragen. Dafür brauchst du verlässliche Informationen und qualifizierten Rat.</p>
    <p>Die lange Version? <a href="post-how-to-use-a-yes-no-wheel.html">So nutzt du ein Ja-oder-Nein-Rad</a> erklärt, wie du die Frage formulierst und beide Antworten prüfst, bevor du drehst.</p>`,
  faq: `<h2>Häufige Fragen</h2>
    <details><summary>Ist das Ja-oder-Nein-Rad zufällig?</summary><p>Ja. Jede Drehung wählt das Ergebnis zufällig mit dem sicheren Zufallsgenerator deines Browsers, dann animiert das Rad zu diesem Feld. Die Animation beeinflusst das Ergebnis nicht.</p></details>
    <details><summary>Ist es wirklich 50/50?</summary><p>Ja. Das Rad hat zwei gleich große Felder, und jede Drehung gibt jeder Antwort die gleiche Chance. Frühere Ergebnisse beeinflussen die nächste nicht.</p></details>
    <details><summary>Was ist der Unterschied zum Münzwurf?</summary><p>Beide geben eine 50/50-Antwort. Das Rad erlaubt zusätzlich Vielleicht, gewichtete Chancen, einen Verlauf und eine Entscheidung vor einer Gruppe auf einem Bildschirm.</p></details>
    <details><summary>Kann ich das Rad im Livestream nutzen?</summary><p>Ja. Füge die Seite in OBS oder Streamlabs als Browser-Quelle hinzu und nutze Interagieren, um auf Drehen zu klicken. Der Vollbildmodus eignet sich auch für Unterricht und Meetings.</p></details>
    <details><summary>Kann ich für dieselbe Frage mehrfach drehen?</summary><p>So oft du willst. Für eine fairere Entscheidung leg die Regel vorher fest, etwa die erste Drehung akzeptieren oder Best of three spielen.</p></details>
    <details><summary>Kann ich manche Optionen wahrscheinlicher machen?</summary><p>Ja, beim Eigenen Rad. Gib einem Eintrag mehr Gewicht, dann nimmt er mehr Fläche ein und gewinnt häufiger.</p></details>
    <details><summary>Kann ich eigene Namen oder eine Liste aus einer Datei nutzen?</summary><p>Ja. Tippe oder füge Einträge ein oder importiere eine CSV-, TXT- oder JSON-Datei. Du kannst jedem Eintrag auch Farbe oder Bild geben.</p></details>
    <details><summary>Sollte ich es für wichtige Entscheidungen nutzen?</summary><p>Nein. Es ist für Spaß und Entscheidungen mit kleinen Einsätzen gedacht. Bei ernsten Themen brauchst du gute Informationen und professionellen Rat.</p></details>
    <details><summary>Funktioniert es offline und bleiben meine Daten privat?</summary><p>Nach dem Laden läuft es im Browser. Listen, Einstellungen und Verlauf bleiben auf deinem Gerät.</p></details>
    <details><summary>Ist das ein kostenloser Glücksrad-Generator?</summary><p>Ja. Neben dem Ja-oder-Nein-Rad kannst du ein eigenes Rad bauen oder fertige Räder für Namen, Zahlen, Essen und Farben nutzen. Alle sind kostenlos und ohne Anmeldung.</p></details>
    <details><summary>Was ist ein Ja-oder-Nein-Generator?</summary><p>Ein Ja-oder-Nein-Generator gibt dir eine zufällige Ja-oder-Nein-Antwort. Dieses Rad macht das per Drehung: Frage stellen, drehen, 50/50-Ergebnis erhalten. Für eine dritte Antwort wechsle zum Ja/Nein/Vielleicht-Rad.</p></details>
    <details><summary>Kostet es etwas?</summary><p>Nein. Das Rad ist kostenlos und braucht kein Konto.</p></details>`,
  more: `<h2>Weitere Glücksrad-Generatoren</h2>
    <p>Über Ja oder Nein hinaus ist diese Seite ein kostenloser Glücksrad-Generator für jede Liste. Wähle das passende und bearbeite es vor der Drehung:</p>
    <ul>
      <li><a href="custom-picker-wheel.html">Eigenes Rad</a>: eigene Einträge, Farben, Gewichte und Bilder.</li>
      <li><a href="random-name-picker.html">Namensrad</a>: einen zufälligen Namen für Klassen, Verlosungen und Teams ziehen.</li>
      <li><a href="random-number-generator.html">Zahlenrad</a>: eine Zufallszahl von 1 bis 20 oder aus deinem Bereich.</li>
      <li><a href="random-food-picker.html">Essensrad</a>: entscheiden, was gegessen wird.</li>
      <li><a href="random-color-generator.html">Farbrad</a>: eine Zufallsfarbe für Kunst, Basteln und Spiele.</li>
    </ul>
    <p>Alle <a href="tools.html">Tools ansehen</a>.</p>`,
  contact: `<h2>Sag uns deine Meinung</h2>
    <p>Fehler gefunden oder eine Idee? <a href="contact.html">Schreib uns</a>, wir schauen es uns an.</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.pt = {
  intro: `<h2>Roleta Sim ou Não grátis e gerador aleatório sem cadastro</h2>
    <p>Esta é uma roleta Sim ou Não e um gerador aleatório de Sim/Não que gira com um clique, além de uma roleta de decisões personalizada para nomes, tarefas, prêmios ou qualquer outra coisa que você precise escolher. É um girador de Sim ou Não por fora e uma roleta de escolha completa por dentro, com modo Sim/Não/Talvez. Tudo funciona no seu navegador: nada para instalar e nenhuma conta para criar.</p>
    <p>Use a aba Roleta Sim/Não para uma resposta rápida ou mude para Roda personalizada para montar sua própria lista. As seções abaixo explicam como cada parte funciona antes de você girar.</p>`,
  howto: `<h2>Como usar a roleta em quatro passos</h2>
    <ol>
      <li><b>Escreva a pergunta no banner.</b> Uma decisão só, com duas respostas e um prazo: “Devo pegar o trem cedo amanhã?” em vez de “Devo organizar minha semana?”. O título é editável, então a roleta pode mostrar a pergunta enquanto gira.</li>
      <li><b>Escolha a roleta.</b> Fique na aba Sim/Não para uma resposta ou abra Roda personalizada e digite, cole ou importe as opções. Cada opção pode ter peso, imagem e cor.</li>
      <li><b>Gire uma vez.</b> Aperte Girar, toque no centro da roleta ou use a barra de espaço. O ponteiro marca o setor vencedor e o resultado aparece em uma janela com o nome da opção.</li>
      <li><b>Fique com o resultado ou defina a regra para outro giro.</b> O modo Eliminação remove o vencedor para o próximo giro não repetir, o modo Acúmulo conta vitórias em vários giros e a aba Resultados guarda um histórico exportável em CSV.</li>
    </ol>
    <p>O primeiro giro é o que vale. Girar de novo porque a resposta não agradou transforma uma decisão em negociação consigo mesmo — exatamente o ciclo que a roleta existe para quebrar.</p>`,
  decided: `<h2>Como o giro é decidido</h2>
    <p>Cada giro escolhe o resultado primeiro e só depois anima a roleta até esse setor. A escolha usa o gerador aleatório do seu navegador (<code>crypto.getRandomValues</code>), feito para resultados imprevisíveis, e recorre a uma função aleatória padrão apenas se o navegador não o suportar. Velocidade, duração e física do ponteiro são só visuais: não mudam qual setor vence.</p>
    <p>Na roleta Sim/Não todos os setores têm a mesma chance. Numa roda personalizada, uma opção com peso 2 tem o dobro de chance de ganhar que uma com peso 1, então você pode criar uma roda em que algumas escolhas são mais prováveis de propósito.</p>`,
  maybe: `<h2>Roleta Sim, Não, Talvez e giros repetidos</h2>
    <p>A roleta padrão dá um Sim ou Não firme. Ative a terceira opção e ela vira uma roleta Sim/Não/Talvez, útil quando “ainda não” é uma resposta justa, como em “Devo decidir amanhã?”. Com três setores iguais, cada resposta tem uma chance em três a cada giro.</p>
    <p>Use Sim/Não quando quiser que a roleta resolva uma pergunta e Sim/Não/Talvez quando quiser um empurrão com espaço para pensar. Um “Talvez” já é um sinal: muitas vezes significa que a escolha importa menos do que parecia ou que falta uma informação.</p>
    <p>Você também pode girar até cinco roletas ao mesmo tempo para ter uma contagem em vez de um resultado único, por exemplo fazendo a mesma pergunta cinco vezes e seguindo a maioria. O placar conta cada resultado e a aba Resultados guarda um histórico exportável em CSV.</p>`,
  fifty: `<h2>A roleta Sim ou Não é mesmo 50/50?</h2>
    <p>Sim. Como gerador aleatório de Sim/Não, ela é justa. A roleta tem dois setores do mesmo tamanho e cada giro escolhe um com 50% de chance usando o gerador seguro do seu navegador. O resultado não depende de onde ela parou da última vez, da força do clique nem da duração do giro.</p>
    <p>Cada giro é independente, então resultados passados não mudam o próximo. Sequências acontecem: cinco “Sim” seguidos aparecem cerca de uma vez a cada 32 sequências de cinco giros. É aleatoriedade normal, não sinal de roleta quebrada nem de “Não atrasado”. Se quiser chances desiguais de propósito, crie uma roda personalizada e dê mais peso a uma opção.</p>`,
  coin: `<h2>Roleta Sim/Não ou jogar uma moeda</h2>
    <p>Moeda e roleta Sim/Não dão as duas uma resposta 50/50, então para uma decisão rápida qualquer uma serve. A roleta acrescenta o que a moeda não faz.</p>
    <ul>
      <li><b>Mais de dois resultados.</b> Adicione Talvez ou mude para uma roda personalizada com quantas opções quiser.</li>
      <li><b>Chances ponderadas.</b> Deixe uma resposta mais provável quando um 50/50 puro não é o que você quer.</li>
      <li><b>Um registro visível.</b> Placar e histórico mostram o que saiu, o que resolve o “o que deu da última vez?”.</li>
      <li><b>Uma tela compartilhada.</b> Um grupo pode ver a mesma roleta num projetor ou celular, e você pode compartilhá-la por link.</li>
    </ul>
    <p>Uma moeda é mais rápida se você tiver uma no bolso. A roleta é melhor quando um grupo precisa ver a decisão, guardar um registro ou ir além de Sim e Não.</p>`,
  custom: `<h2>Criar uma roleta personalizada</h2>
    <p>Abra a aba Roda personalizada para inserir suas opções. Digite uma a uma ou cole uma lista inteira na visão de texto, com uma opção por linha ou um peso e um nome separados por vírgula. Cada opção pode ter cor, imagem e peso próprios, e você pode ocultar, duplicar, excluir ou arrastar para reordenar.</p>
    <ul>
      <li><b>Importar e exportar:</b> carregue uma lista de CSV, TXT ou JSON e exporte sua lista ou o histórico ao terminar.</li>
      <li><b>Modo Eliminação:</b> remova cada vencedor após a escolha, para todos participarem exatamente uma vez. Ideal para assentos, ordem de apresentação e rodízio de tarefas.</li>
      <li><b>Modo Acúmulo:</b> mantenha uma classificação ao vivo de quantas vezes cada opção venceu.</li>
      <li><b>Opções misteriosas:</b> oculte os nomes na roleta ou o resultado até revelar, para criar suspense no grupo.</li>
      <li><b>Embaralhar, ordenar e buscar</b> ajudam com listas longas.</li>
    </ul>`,
  settings: `<h2>Configurações e apresentação para um grupo</h2>
    <p>Abra Configurações para mudar a duração do giro (1 a 15 segundos), a velocidade inicial, se ela gira devagar em repouso e se toca tique, vitória ou confete. Você pode alternar entre tema claro e escuro, escolher uma paleta e editar o título e a descrição da roleta.</p>
    <p>O modo apresentação em tela cheia remove o resto da página, ótimo para projetor de sala ou tela compartilhada. Aperte Espaço ou Enter para girar e Esc para sair da tela cheia.</p>`,
  share: `<h2>Compartilhe ou incorpore sua roleta</h2>
    <p>Use o botão Compartilhar para copiar um link que contém sua roleta. A lista fica no próprio link, então quem abrir vê a mesma roleta sem precisar de conta. Se você tem um site ou uma página de aula, também pode copiar um trecho iframe e incorporar a roleta diretamente.</p>`,
  stream: `<h2>Usar a roleta ao vivo ou em sala de aula</h2>
    <p>Como a roleta é uma página web normal, você pode mostrá-la a uma plateia sem instalar nada. Para uma live, adicione a página como fonte de navegador no OBS ou Streamlabs e use Interagir para clicar em Girar. Para aula ou reunião, abra em tela cheia num projetor ou tela compartilhada.</p>
    <p>Ative o modo Mistério para esconder o resultado até a revelação, e deixe confete e sons para um momento mais animado. Se precisar das mesmas opções sempre, monte a roleta uma vez, copie o link e reutilize.</p>`,
  languages: `<h2>Dez idiomas</h2>
    <p>A roleta está disponível em inglês, espanhol, francês, alemão, português, italiano, japonês, coreano, chinês e árabe, com layout da direita para a esquerda no árabe. Ela escolhe um idioma pelo navegador, lembra sua escolha, e você pode trocar a qualquer momento pelo menu ou adicionando <code>?lang=</code> e um código de idioma ao endereço.</p>`,
  privacy: `<h2>Privacidade: o que fica no seu dispositivo</h2>
    <p>Suas listas, configurações e histórico ficam no seu próprio navegador e não são enviados a nenhum servidor, e a roleta continua funcionando offline depois que a página carrega. Veja a <a href="privacy.html">Política de privacidade</a> e a <a href="cookies.html">Política de cookies</a> para detalhes sobre análise e cookies neste site.</p>`,
  uses: `<h2>Bons usos para uma roleta Sim ou Não</h2>
    <p>A roleta funciona melhor em escolhas pequenas em que qualquer das duas respostas serve:</p>
    <ul class="pills"><li>Comer fora hoje?</li><li>Ir à academia?</li><li>Mais um episódio?</li><li>Experimentar algo novo?</li><li>Começar o jogo?</li></ul>
    <h3>Salas de aula e equipes</h3><p>Escolha quem responde, se roda outra partida ou a ordem de apresentação com o modo Eliminação, para ninguém ser sorteado duas vezes.</p>
    <h3>Jogos de festa e lives</h3><p>Gire para decidir se um jogador cumpre o desafio, responde à pergunta ou passa a vez. Use o modo Mistério para criar suspense na plateia.</p>
    <h3>Desempatar</h3><p>Quando duas opções estão próximas e você realmente não consegue escolher, um giro encerra o debate. Repare em como se sente com o resultado, porque sua reação costuma ser informação útil.</p>`,
  tips: `<h2>Dicas para uma resposta melhor</h2>
    <h3>Faça uma pergunta clara</h3><p>“Cozinho hoje à noite?” funciona melhor que “O que faço hoje à noite?”. Sim e Não precisam ser respostas reais e aceitáveis.</p>
    <h3>Defina sua regra antes de girar</h3><p>Decida antes se o primeiro resultado é definitivo ou se haverá melhor de três. Sem regra, é fácil continuar girando até ouvir o que queria.</p>
    <h3>Observe sua reação</h3><p>Se a roleta diz Não e você fica decepcionado, aprendeu o que queria. Você pode seguir a roleta ou essa sensação.</p>
    <h3>Mantenha o risco baixo</h3><p>Não use resultado aleatório para decisões de saúde, segurança, dinheiro ou jurídicas. Para isso, use informação confiável e um profissional qualificado.</p>
    <p>Quer a versão longa? <a href="post-how-to-use-a-yes-no-wheel.html">Como usar uma roleta Sim ou Não</a> explica como escrever a pergunta e testar as duas respostas antes de girar.</p>`,
  faq: `<h2>Perguntas frequentes</h2>
    <details><summary>A roleta Sim ou Não é aleatória?</summary><p>Sim. Cada giro escolhe o resultado ao acaso com o gerador seguro do navegador e depois a roleta anima até esse setor. A animação não influencia o resultado.</p></details>
    <details><summary>É mesmo 50/50?</summary><p>Sim. Tem dois setores iguais e cada giro dá a mesma chance a cada resposta. Resultados anteriores não afetam o próximo.</p></details>
    <details><summary>Qual a diferença de jogar uma moeda?</summary><p>As duas dão uma resposta 50/50. A roleta ainda permite adicionar Talvez, ponderar chances, guardar histórico e mostrar a decisão para um grupo numa tela.</p></details>
    <details><summary>Posso usar a roleta numa live?</summary><p>Sim. Adicione a página como fonte de navegador no OBS ou Streamlabs e use Interagir para clicar em Girar. A tela cheia também funciona bem em aulas e reuniões.</p></details>
    <details><summary>Posso girar mais de uma vez para a mesma pergunta?</summary><p>Pode girar quanto quiser. Para uma decisão mais justa, escolha a regra antes, como aceitar o primeiro giro ou fazer melhor de três.</p></details>
    <details><summary>Posso tornar algumas opções mais prováveis?</summary><p>Sim, na Roda personalizada. Dê mais peso a uma opção e ela ocupa mais espaço e vence com mais frequência.</p></details>
    <details><summary>Posso usar meus próprios nomes ou uma lista de arquivo?</summary><p>Sim. Digite ou cole opções, ou importe um arquivo CSV, TXT ou JSON. Também pode adicionar cor ou imagem a cada opção.</p></details>
    <details><summary>Devo usar para decisões importantes?</summary><p>Não. É feita para diversão e escolhas de baixo risco. Para assuntos sérios, use boa informação e orientação profissional.</p></details>
    <details><summary>Funciona offline e meus dados são privados?</summary><p>Depois que a página carrega, funciona no navegador. Suas listas, configurações e histórico ficam no seu dispositivo.</p></details>
    <details><summary>Este é um gerador de roleta grátis?</summary><p>Sim. Além da roleta Sim ou Não, você pode criar uma roda personalizada ou usar roletas prontas para nomes, números, comida e cores. Todas são grátis e sem cadastro.</p></details>
    <details><summary>O que é um gerador de sim ou não?</summary><p>Um gerador de sim ou não dá uma resposta aleatória de sim ou não. Esta roleta faz isso girando: faça a pergunta, aperte girar e receba um resultado 50/50. Mude para a roleta sim/não/talvez para uma terceira resposta.</p></details>
    <details><summary>Isso custa algo?</summary><p>Não. A roleta é grátis e não exige conta.</p></details>`,
  more: `<h2>Mais geradores de girar a roleta</h2>
    <p>Além de Sim ou Não, este site é um gerador grátis de roletas para qualquer lista. Escolha a que combina e edite antes de girar:</p>
    <ul>
      <li><a href="custom-picker-wheel.html">Roleta personalizada</a>: suas opções, cores, pesos e imagens.</li>
      <li><a href="random-name-picker.html">Roleta de nomes</a>: sorteie um nome para turmas, rifas e equipes.</li>
      <li><a href="random-number-generator.html">Roleta de números</a>: sorteie um número de 1 a 20 ou do seu intervalo.</li>
      <li><a href="random-food-picker.html">Roleta de comida</a>: decida o que comer.</li>
      <li><a href="random-color-generator.html">Roleta de cores</a>: sorteie uma cor para arte, artesanato e jogos.</li>
    </ul>
    <p>Ver <a href="tools.html">todas as ferramentas</a>.</p>`,
  contact: `<h2>Conte o que você acha</h2>
    <p>Encontrou um bug ou tem uma ideia? <a href="contact.html">Envie uma mensagem</a> e vamos analisar.</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.it = {
  intro: `<h2>Ruota Sì o No gratis e generatore casuale senza registrazione</h2>
    <p>Questa è una ruota Sì o No e un generatore casuale Sì/No da girare con un clic, più una ruota delle decisioni personalizzata per nomi, compiti, premi o qualsiasi altra cosa tu debba scegliere. Semplice giroscopio Sì/No in superficie, ma con una ruota di scelta completa sotto, incluso il modo Sì/No/Forse. Tutto gira nel browser: niente da installare, nessun account da creare.</p>
    <p>Usa la scheda Ruota Sì/No per una risposta rapida o passa a Ruota personalizzata per costruire la tua lista. Le sezioni qui sotto spiegano come funziona ogni parte prima che tu giri.</p>`,
  howto: `<h2>Come usare la ruota in quattro passi</h2>
    <ol>
      <li><b>Scrivi la domanda nel banner.</b> Una sola decisione, due risposte e un orizzonte: «Devo prendere il treno presto domani?» invece di «Devo sistemare la settimana?». Il titolo è modificabile, così la ruota può mostrare la domanda mentre gira.</li>
      <li><b>Scegli la ruota.</b> Resta su Sì/No per una risposta o apri Ruota personalizzata e scrivi, incolla o importa le opzioni. Ogni voce può avere peso, immagine e colore.</li>
      <li><b>Gira una volta.</b> Premi Gira, tocca il centro della ruota o usa la barra spaziatrice. Il puntatore segna lo spicchio vincente e il risultato appare in una finestra con il nome dell’opzione.</li>
      <li><b>Tieni il risultato o fissa la regola per un altro giro.</b> Il modo Eliminazione toglie il vincitore perché il giro successivo non lo ripeta, Accumulo conta le vittorie su più giri e la scheda Risultati conserva una cronologia esportabile in CSV.</li>
    </ol>
    <p>Il primo giro è quello che conta. Girare di nuovo perché la risposta non piace trasforma una decisione in una trattativa con te stesso: è proprio il loop che la ruota deve rompere.</p>`,
  decided: `<h2>Come viene deciso il giro</h2>
    <p>Ogni giro sceglie prima il risultato, poi anima la ruota fino a quello spicchio. La scelta usa il generatore casuale del browser (<code>crypto.getRandomValues</code>), progettato per risultati imprevedibili, e ricorre a una funzione casuale standard solo se il browser non lo supporta. Velocità, durata e fisica del puntatore sono solo visive: non cambiano quale spicchio vince.</p>
    <p>Nella ruota Sì/No ogni spicchio ha la stessa probabilità. In una ruota personalizzata, una voce con peso 2 ha il doppio delle probabilità di vincere rispetto a una con peso 1, così puoi rendere alcune scelte più probabili di proposito.</p>`,
  maybe: `<h2>Ruota Sì, No, Forse e giri ripetuti</h2>
    <p>La ruota predefinita dà un Sì o un No netto. Attiva la terza opzione e diventa una ruota Sì/No/Forse, utile quando «non ancora» è una risposta onesta, come in «Devo decidere domani?». Con tre spicchi uguali, ogni risposta ha una probabilità su tre a ogni giro.</p>
    <p>Usa Sì/No quando vuoi che la ruota chiuda una questione e Sì/No/Forse quando cerchi una spinta che lasci spazio al pensiero. Un «Forse» è già un segnale: spesso significa che la scelta conta meno del previsto o che manca un’informazione.</p>
    <p>Puoi anche girare fino a cinque ruote insieme per avere un conteggio invece di un solo risultato, per esempio ponendo la stessa domanda cinque volte e seguendo la maggioranza. Il tabellone conta ogni risultato e la scheda Risultati conserva una cronologia esportabile in CSV.</p>`,
  fifty: `<h2>La ruota Sì o No è davvero 50/50?</h2>
    <p>Sì. Come generatore casuale Sì/No è equa. La ruota ha due spicchi uguali e ogni giro ne sceglie uno con il 50% di probabilità usando il generatore sicuro del browser. Il risultato non dipende da dove si è fermata l’ultima volta, dalla forza del clic o dalla durata del giro.</p>
    <p>Ogni giro è indipendente, quindi i risultati passati non cambiano il successivo. Le serie esistono: cinque «Sì» di fila capitano circa una volta ogni 32 sequenze di cinque giri. È casualità normale, non una ruota rotta né un «No in ritardo». Se vuoi probabilità disuguali di proposito, crea una ruota personalizzata e dai più peso a una voce.</p>`,
  coin: `<h2>Ruota Sì/No o lancio della moneta</h2>
    <p>Moneta e ruota Sì/No danno entrambe una risposta 50/50, quindi per una decisione rapida vanno bene tutte e due. La ruota aggiunge ciò che la moneta non può fare.</p>
    <ul>
      <li><b>Più di due esiti.</b> Aggiungi Forse o passa a una ruota personalizzata con quante opzioni vuoi.</li>
      <li><b>Probabilità ponderate.</b> Rendi una risposta più probabile quando un 50/50 netto non è ciò che cerchi.</li>
      <li><b>Un registro visibile.</b> Tabellone e cronologia mostrano cosa è uscito, risolvendo il «cosa aveva detto l’altra volta?».</li>
      <li><b>Uno schermo condiviso.</b> Un gruppo può vedere la stessa ruota su un proiettore o un telefono, e puoi condividerla con un link.</li>
    </ul>
    <p>Una moneta è più veloce se ne hai una in tasca. La ruota è meglio quando un gruppo deve vedere la decisione, conservare un registro o andare oltre Sì e No.</p>`,
  custom: `<h2>Creare una ruota personalizzata</h2>
    <p>Apri la scheda Ruota personalizzata per inserire le tue voci. Scrivile una alla volta o incolla un’intera lista nella vista testo, una voce per riga oppure peso e nome separati da una virgola. Ogni voce può avere colore, immagine e peso propri, e puoi nascondere, duplicare, eliminare o trascinare per riordinare.</p>
    <ul>
      <li><b>Importa ed esporta:</b> carica una lista da CSV, TXT o JSON ed esporta la lista o la cronologia quando hai finito.</li>
      <li><b>Modo Eliminazione:</b> rimuovi ogni vincitore dopo la scelta, così tutti passano esattamente una volta. Ideale per posti, ordine di presentazione e turni dei compiti.</li>
      <li><b>Modo Accumulo:</b> tieni una classifica in tempo reale di quante volte vince ogni voce.</li>
      <li><b>Opzioni mistero:</b> nascondi i nomi sulla ruota o il risultato fino alla rivelazione, per creare suspense nel gruppo.</li>
      <li><b>Mescola, ordina e cerca</b> aiutano con le liste lunghe.</li>
    </ul>`,
  settings: `<h2>Impostazioni e presentazione a un gruppo</h2>
    <p>Apri Impostazioni per cambiare la durata del giro (da 1 a 15 secondi), la velocità iniziale, la rotazione lenta a riposo e se suonano tic, vittoria o coriandoli. Puoi passare tra tema chiaro e scuro, scegliere una tavolozza e modificare titolo e descrizione della ruota.</p>
    <p>Il modo presentazione a schermo intero elimina il resto della pagina, perfetto per un proiettore in classe o uno schermo condiviso. Premi Spazio o Invio per girare ed Esc per uscire.</p>`,
  share: `<h2>Condividi o incorpora la tua ruota</h2>
    <p>Usa il pulsante Condividi per copiare un link che contiene la tua ruota. La lista è salvata nel link stesso, quindi chi lo apre vede la stessa ruota senza account. Se hai un sito o una pagina di classe, puoi anche copiare uno snippet iframe e incorporare la ruota direttamente.</p>`,
  stream: `<h2>Usare la ruota in diretta o in classe</h2>
    <p>Poiché la ruota è una normale pagina web, puoi mostrarla a un pubblico senza installare nulla. Per una diretta, aggiungi la pagina come sorgente browser in OBS o Streamlabs e usa Interagisci per cliccare Gira. Per classe o riunione, aprila a schermo intero su proiettore o schermo condiviso.</p>
    <p>Attiva il modo Mistero per nascondere il risultato fino alla rivelazione, e lascia coriandoli e suoni per un momento più vivace. Se ti servono sempre le stesse opzioni, costruisci la ruota una volta, copia il link e riusalo.</p>`,
  languages: `<h2>Dieci lingue</h2>
    <p>La ruota è disponibile in inglese, spagnolo, francese, tedesco, portoghese, italiano, giapponese, coreano, cinese e arabo, con layout da destra a sinistra per l’arabo. Sceglie una lingua dal browser, ricorda la tua scelta e puoi cambiarla in qualsiasi momento dal menu o aggiungendo <code>?lang=</code> e un codice lingua all’indirizzo.</p>`,
  privacy: `<h2>Privacy: cosa resta sul tuo dispositivo</h2>
    <p>Le tue liste, impostazioni e cronologie sono salvate nel tuo browser e non vengono inviate a nessun server; la ruota continua a funzionare offline una volta caricata la pagina. Vedi l’<a href="privacy.html">informativa sulla privacy</a> e l’<a href="cookies.html">informativa sui cookie</a> per i dettagli su analisi e cookie di questo sito.</p>`,
  uses: `<h2>Buoni usi per una ruota Sì o No</h2>
    <p>La ruota funziona meglio per scelte piccole in cui entrambe le risposte vanno bene:</p>
    <ul class="pills"><li>Ceniamo fuori stasera?</li><li>Vado in palestra?</li><li>Un altro episodio?</li><li>Provo qualcosa di nuovo?</li><li>Inizio la partita?</li></ul>
    <h3>Classi e squadre</h3><p>Decidi chi risponde, se fare un altro giro o l’ordine di presentazione con il modo Eliminazione, così nessuno viene scelto due volte.</p>
    <h3>Feste e dirette</h3><p>Gira per decidere se un giocatore accetta la sfida, risponde alla domanda o passa il turno. Usa il modo Mistero per il suspense.</p>
    <h3>Spareggio</h3><p>Quando due opzioni sono vicine e davvero non riesci a scegliere, un giro chiude il dibattito. Osserva come ti senti rispetto al risultato: la tua reazione è spesso un’informazione utile.</p>`,
  tips: `<h2>Consigli per una risposta migliore</h2>
    <h3>Fai una domanda chiara</h3><p>«Cucino stasera?» funziona meglio di «Cosa faccio stasera?». Sia Sì sia No devono essere risposte reali e accettabili.</p>
    <h3>Fissa la regola prima di girare</h3><p>Decidi in anticipo se il primo risultato è definitivo o se farai il meglio di tre. Senza regola è facile continuare a girare finché non senti ciò che volevi.</p>
    <h3>Nota la tua reazione</h3><p>Se la ruota dice No e resti deluso, hai capito cosa volevi. Puoi seguire la ruota o quella sensazione.</p>
    <h3>Tieni la posta bassa</h3><p>Non usare un risultato casuale per salute, sicurezza, denaro o decisioni legali. Per quelle servono informazioni affidabili e un professionista qualificato.</p>
    <p>Vuoi la versione lunga? <a href="post-how-to-use-a-yes-no-wheel.html">Come usare una ruota Sì o No</a> spiega come scrivere la domanda e provare entrambe le risposte prima di girare.</p>`,
  faq: `<h2>Domande frequenti</h2>
    <details><summary>La ruota Sì o No è casuale?</summary><p>Sì. Ogni giro sceglie il risultato a caso con il generatore sicuro del browser, poi la ruota si anima fino a quello spicchio. L’animazione non influenza l’esito.</p></details>
    <details><summary>È davvero 50/50?</summary><p>Sì. Ha due spicchi uguali e ogni giro dà a ogni risposta la stessa probabilità. I risultati precedenti non influenzano il successivo.</p></details>
    <details><summary>Che differenza c’è con il lancio di una moneta?</summary><p>Entrambi danno una risposta 50/50. La ruota permette anche di aggiungere Forse, ponderare le probabilità, tenere una cronologia e mostrare la decisione a un gruppo su uno schermo.</p></details>
    <details><summary>Posso usare la ruota in diretta?</summary><p>Sì. Aggiungi la pagina come sorgente browser in OBS o Streamlabs e usa Interagisci per cliccare Gira. Lo schermo intero va bene anche in classe e nelle riunioni.</p></details>
    <details><summary>Posso girare più volte per la stessa domanda?</summary><p>Puoi girare quanto vuoi. Per una decisione più equa scegli la regola prima, come accettare il primo giro o fare il meglio di tre.</p></details>
    <details><summary>Posso rendere alcune opzioni più probabili?</summary><p>Sì, nella Ruota personalizzata. Dai più peso a una voce: occupa più spazio e vince più spesso.</p></details>
    <details><summary>Posso usare nomi miei o una lista da file?</summary><p>Sì. Scrivi o incolla le voci, oppure importa un file CSV, TXT o JSON. Puoi anche aggiungere colore o immagine a ogni voce.</p></details>
    <details><summary>Devo usarla per decisioni importanti?</summary><p>No. È pensata per il divertimento e scelte di poco conto. Per questioni serie servono buone informazioni e un parere professionale.</p></details>
    <details><summary>Funziona offline e i miei dati restano privati?</summary><p>Una volta caricata la pagina funziona nel browser. Liste, impostazioni e cronologia restano sul tuo dispositivo.</p></details>
    <details><summary>È un generatore di ruota gratuito?</summary><p>Sì. Oltre alla ruota Sì o No puoi creare una ruota personalizzata o usare ruote pronte per nomi, numeri, cibo e colori. Tutte gratuite e senza registrazione.</p></details>
    <details><summary>Cos’è un generatore sì o no?</summary><p>Un generatore sì o no dà una risposta casuale sì o no. Questa ruota lo fa girando: fai la domanda, premi gira e ottieni un risultato 50/50. Passa alla ruota sì/no/forse per una terza risposta.</p></details>
    <details><summary>Costa qualcosa?</summary><p>No. La ruota è gratuita e non richiede un account.</p></details>`,
  more: `<h2>Altri generatori di ruote</h2>
    <p>Oltre a Sì o No, questo sito è un generatore gratuito di ruote per qualsiasi lista. Scegli quella giusta e modificala prima di girare:</p>
    <ul>
      <li><a href="custom-picker-wheel.html">Ruota personalizzata</a>: voci, colori, pesi e immagini tuoi.</li>
      <li><a href="random-name-picker.html">Ruota dei nomi</a>: estrai un nome per classi, lotterie e squadre.</li>
      <li><a href="random-number-generator.html">Ruota dei numeri</a>: estrai un numero da 1 a 20 o dal tuo intervallo.</li>
      <li><a href="random-food-picker.html">Ruota del cibo</a>: decidi cosa mangiare.</li>
      <li><a href="random-color-generator.html">Ruota dei colori</a>: estrai un colore per arte, lavoretti e giochi.</li>
    </ul>
    <p>Vedi <a href="tools.html">tutti gli strumenti</a>.</p>`,
  contact: `<h2>Dicci cosa pensi</h2>
    <p>Hai trovato un bug o hai un’idea? <a href="contact.html">Scrivici</a> e daremo un’occhiata.</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.ja = {
  intro: `<h2>無料のイエス・ノー・ルーレットと登録不要のランダム生成ツール</h2>
    <p>ワンクリックで回せる無料のイエス・ノー・ルーレット兼ランダムなイエス/ノー生成ツールに加え、名前・タスク・景品など何でも選べるカスタム決定ルーレットです。外見はシンプルなイエス/ノー・スピナーですが、中身はイエス/ノー/たぶんモードを備えた本格的な選択ルーレットです。すべてブラウザ内で動作し、インストールもアカウント作成も不要です。</p>
    <p>すぐに答えが欲しいときは「イエス/ノー」タブ、自分のリストを作るときは「カスタムルーレット」に切り替えます。以下のセクションで各部分の仕組みを説明します。</p>`,
  howto: `<h2>4ステップでルーレットを使う</h2>
    <ol>
      <li><b>バナーに質問を書く。</b> 答えが2つある1つの決定と期限を決めます。「今週の予定をどうする？」より「明日の早い電車に乗るべき？」のように具体的に。タイトルは編集できるので、回している間も質問を表示できます。</li>
      <li><b>ルーレットを選ぶ。</b> すぐ答えるならイエス/ノーのまま、自分で選ぶならカスタムルーレットを開き、入力・貼り付け・読み込みで候補を追加します。各候補には重み・画像・色を設定できます。</li>
      <li><b>1回だけ回す。</b> 「回す」を押す、ホイール中央をタップ、またはスペースキーを押します。ポインターが当選スライスを示し、結果が候補名とともにポップアップで表示されます。</li>
      <li><b>結果を受け入れるか、次の回転のルールを決める。</b> 勝ち抜きモードは当選者を外して次の回転で繰り返さないようにし、集計モードは複数回の勝ち数を数え、結果タブにはCSVで書き出せる履歴が残ります。</li>
    </ol>
    <p>意味があるのは最初の1回です。答えが気に入らないからと回し直すのは、決定を自分との交渉に変えること。それこそがルーレットが断ち切るためのループです。</p>`,
  decided: `<h2>結果はどう決まるのか</h2>
    <p>各回転はまず結果を選び、そのスライスまでルーレットを動かします。選択にはブラウザの乱数生成器（<code>crypto.getRandomValues</code>）を使い、予測できない出力のために設計されています。未対応のブラウザでのみ標準の乱数関数に切り替わります。回転速度・時間・ポインターの動きは見た目だけで、当選スライスには影響しません。</p>
    <p>イエス/ノー・ルーレットではどのスライスも同じ確率です。カスタムルーレットでは、重み2の候補は重み1の2倍当たりやすく、意図的に当たりやすい選択肢を作れます。</p>`,
  maybe: `<h2>イエス・ノー・たぶんルーレットと繰り返し回転</h2>
    <p>標準のルーレットは明確なイエスかノーを返します。3つ目の選択肢をオンにするとイエス/ノー/たぶんルーレットになり、「まだ決めない」が正直な答えになる質問に向いています。3つの等しいスライスなら、各回転でそれぞれ3分の1の確率です。</p>
    <p>質問を決着させたいときはイエス/ノー、考える余地を残したいときはイエス/ノー/たぶんを使います。「たぶん」も立派なシグナルで、選択の重要度が思ったより低いか、情報がもう1つ必要という意味であることがよくあります。</p>
    <p>最大5つのルーレットを同時に回して、1つの結果ではなく集計を取ることもできます。同じ質問を5回して多数決を取るような使い方です。スコアボードが各結果を数え、結果タブにはCSVで書き出せる履歴が残ります。</p>`,
  fifty: `<h2>イエス・ノー・ルーレットは本当に50/50？</h2>
    <p>はい。ランダムなイエス/ノー生成ツールとして公平です。ルーレットには同じ大きさの2つのスライスがあり、各回転はブラウザの安全な乱数生成器を使って50%の確率でどちらかを選びます。前回どこで止まったか、クリックの強さ、回転時間には左右されません。</p>
    <p>各回転は独立しているので、過去の結果は次に影響しません。連続は起こります。5回連続イエスは、5回1組の約32組に1回程度です。これは正常なランダム性で、壊れたルーレットでも「そろそろノー」でもありません。意図的に偏らせたい場合はカスタムルーレットで候補の重みを上げてください。</p>`,
  coin: `<h2>イエス/ノー・ルーレットとコイントス</h2>
    <p>コイントスもイエス/ノー・ルーレットも50/50の答えを出すので、素早い決断ならどちらでも構いません。ルーレットにはコインにできないことがあります。</p>
    <ul>
      <li><b>3つ以上の結果。</b> たぶんを追加するか、好きな数の候補があるカスタムルーレットに切り替えられます。</li>
      <li><b>重み付き確率。</b> 完全な50/50が望みでないとき、片方の答えを当たりやすくできます。</li>
      <li><b>見える記録。</b> スコアボードと履歴が結果を示すので、「前回は何だった？」が解決します。</li>
      <li><b>共有スクリーン。</b> グループでプロジェクターやスマホの同じルーレットを見られ、リンクで共有もできます。</li>
    </ul>
    <p>ポケットにコインがあればコインの方が速い。グループに決定を見せたい、記録を残したい、イエスとノーを超えたいならルーレットが向いています。</p>`,
  custom: `<h2>カスタムルーレットを作る</h2>
    <p>カスタムルーレットのタブを開いて候補を入力します。1つずつ入力しても、テキスト表示でリスト全体を貼り付けてもかまいません。1行に1候補、または「重み, 名前」をカンマで区切ります。候補ごとに色・画像・重みを設定でき、非表示・複製・削除・ドラッグでの並べ替えも可能です。</p>
    <ul>
      <li><b>読み込みと書き出し：</b> CSV・TXT・JSONからリストを読み込み、終わったらリストや履歴を書き出せます。</li>
      <li><b>勝ち抜きモード：</b> 当選者を毎回外すので、全員がちょうど1回ずつ参加します。席順、発表順、家事の当番に向いています。</li>
      <li><b>集計モード：</b> 各候補が何回勝ったかのランキングをリアルタイムで表示します。</li>
      <li><b>ミステリー：</b> ルーレット上の名前、または結果を公開まで隠して、グループに緊張感を演出します。</li>
      <li><b>シャッフル・並べ替え・検索</b> で長いリストも扱いやすくなります。</li>
    </ul>`,
  settings: `<h2>設定とグループへの提示</h2>
    <p>設定を開くと、回転時間（1〜15秒）、開始速度、待機中のゆっくり回転、ティック音・勝利音・紙吹雪のオンオフを変更できます。ライト/ダークテーマの切り替え、カラーパレットの選択、ルーレットのタイトルと説明の編集もできます。</p>
    <p>全画面プレゼンモードでは周囲のページが消え、教室のプロジェクターや共有スクリーンに最適です。スペースまたはEnterで回転、Escで全画面を終了します。</p>`,
  share: `<h2>ルーレットを共有・埋め込み</h2>
    <p>共有ボタンでルーレットを含むリンクをコピーできます。リストはリンク自体に保存されるので、開いた人はアカウントなしで同じルーレットを見られます。ウェブサイトやクラスのページがあれば、iframeスニペットをコピーして直接埋め込むこともできます。</p>`,
  stream: `<h2>配信や教室で使う</h2>
    <p>ルーレットは普通のウェブページなので、何もインストールせずに観客へ見せられます。ライブ配信ではOBSやStreamlabsのブラウザソースとして追加し、「操作」機能で回すをクリックします。教室や会議ではプロジェクターや共有スクリーンで全画面表示にします。</p>
    <p>ミステリーモードで結果を公開まで隠し、紙吹雪とサウンドで盛り上げられます。いつも同じ候補が必要なら、一度ルーレットを作って共有リンクをコピーし、再利用してください。</p>`,
  languages: `<h2>10言語</h2>
    <p>ルーレットは英語、スペイン語、フランス語、ドイツ語、ポルトガル語、イタリア語、日本語、韓国語、中国語、アラビア語で利用でき、アラビア語は右から左のレイアウトになります。ブラウザの言語を選び、選択を記憶します。メニューから、またはアドレスに<code>?lang=</code>と言語コードを付けて、いつでも切り替えられます。</p>`,
  privacy: `<h2>プライバシー：端末に残るもの</h2>
    <p>リスト、設定、回転履歴は自分のブラウザに保存され、サーバーには送信されません。ページを読み込んだ後はオフラインでも動作します。分析とCookieの詳細は<a href="privacy.html">プライバシーポリシー</a>と<a href="cookies.html">Cookieポリシー</a>をご覧ください。</p>`,
  uses: `<h2>イエス/ノー・ルーレットの良い使い方</h2>
    <p>どちらの答えでも構わない小さな選択に向いています。</p>
    <ul class="pills"><li>今夜は外食？</li><li>ジムに行く？</li><li>もう1話見る？</li><li>新しいことを試す？</li><li>ゲームを始める？</li></ul>
    <h3>教室とチーム</h3><p>次に答える人、もう1ラウンドやるか、発表順を勝ち抜きモードで決めれば、同じ人が2回選ばれません。</p>
    <h3>パーティーゲームと配信</h3><p>プレイヤーがチャレンジを受けるか、質問に答えるか、パスするかを回して決めます。ミステリーモードで観客を盛り上げましょう。</p>
    <h3>同点の決着</h3><p>2つの選択肢が僅差で本当に選べないとき、1回の回転で議論が終わります。結果への自分の反応に注目してください。その感情は多くの場合、有用な情報です。</p>`,
  tips: `<h2>より良い答えを得るコツ</h2>
    <h3>明確な質問を1つ</h3><p>「今夜ご飯を作る？」は「今夜何をしよう？」より機能します。イエスもノーも現実的で受け入れられる答えである必要があります。</p>
    <h3>回す前にルールを決める</h3><p>最初の結果で確定するか、3回中の2勝にするかを前もって決めます。ルールがなければ、望む答えが出るまで回し続けがちです。</p>
    <h3>自分の反応に気づく</h3><p>ルーレットがノーで残念なら、本当に欲しかったものが分かったということ。ルーレットに従っても、その気持ちに従ってもかまいません。</p>
    <h3>リスクを低く保つ</h3><p>健康、安全、お金、法律の判断にランダムな結果を使わないでください。信頼できる情報と専門家の助言を利用しましょう。</p>
    <p>詳しい版は<a href="post-how-to-use-a-yes-no-wheel.html">イエス/ノー・ルーレットの使い方</a>で、質問の書き方と回す前に両方の答えを試す方法を説明しています。</p>`,
  faq: `<h2>よくある質問</h2>
    <details><summary>イエス/ノー・ルーレットはランダムですか？</summary><p>はい。各回転はブラウザの安全な乱数生成器で結果を選び、そのスライスまでルーレットが動きます。アニメーションは結果に影響しません。</p></details>
    <details><summary>本当に50/50ですか？</summary><p>はい。同じ大きさの2つのスライスがあり、各回転でどちらの答えにも同じ確率があります。過去の結果は次に影響しません。</p></details>
    <details><summary>コイントスとの違いは？</summary><p>どちらも50/50の答えです。ルーレットはさらに、たぶんの追加、確率の重み付け、履歴の保存、グループへの画面表示ができます。</p></details>
    <details><summary>ライブ配信で使えますか？</summary><p>はい。OBSやStreamlabsでブラウザソースとして追加し、「操作」で回すをクリックします。全画面は教室や会議にも適しています。</p></details>
    <details><summary>同じ質問で何度も回せますか？</summary><p>何度でも回せます。より公平に決めるなら、最初の結果を採用するか3回中の2勝にするかを先に決めましょう。</p></details>
    <details><summary>一部の候補を当たりやすくできますか？</summary><p>はい、カスタムルーレットでできます。候補の重みを上げると、面積が広がり当たりやすくなります。</p></details>
    <details><summary>自分の名前やファイルのリストを使えますか？</summary><p>はい。入力・貼り付けのほか、CSV・TXT・JSONファイルを読み込めます。候補ごとに色や画像も追加できます。</p></details>
    <details><summary>重要な決定に使うべきですか？</summary><p>いいえ。娯楽と軽い選択のためのものです。重大な事柄は信頼できる情報と専門家の助言に従ってください。</p></details>
    <details><summary>オフラインでも動き、データは安全ですか？</summary><p>ページを読み込めばブラウザ内で動作します。リスト、設定、履歴は端末に残ります。</p></details>
    <details><summary>無料のルーレット生成ツールですか？</summary><p>はい。イエス/ノー・ルーレットのほか、カスタムルーレットや、名前・数字・食べ物・色の既製ルーレットも使えます。すべて無料・登録不要です。</p></details>
    <details><summary>イエス/ノー生成ツールとは？</summary><p>ランダムなイエスかノーの答えを出すツールです。このルーレットは回して答えを出します。質問して回せば50/50の結果。3つ目の答えが欲しいときはイエス/ノー/たぶんに切り替えます。</p></details>
    <details><summary>料金はかかりますか？</summary><p>いいえ。無料で、アカウントも不要です。</p></details>`,
  more: `<h2>その他のルーレット生成ツール</h2>
    <p>イエス/ノーだけでなく、このサイトはどんなリストにも使える無料のルーレット生成ツールです。合うものを選び、回す前に編集してください。</p>
    <ul>
      <li><a href="custom-picker-wheel.html">カスタムルーレット</a>：自分の候補、色、重み、画像。</li>
      <li><a href="random-name-picker.html">名前ルーレット</a>：クラス、抽選、チームの名前をランダムに。</li>
      <li><a href="random-number-generator.html">数字ルーレット</a>：1〜20または自分の範囲から数字を選ぶ。</li>
      <li><a href="random-food-picker.html">食べ物ルーレット</a>：何を食べるか決める。</li>
      <li><a href="random-color-generator.html">色ルーレット</a>：アート、工作、ゲーム用の色をランダムに。</li>
    </ul>
    <p><a href="tools.html">すべてのツール</a>を見る。</p>`,
  contact: `<h2>ご意見をお聞かせください</h2>
    <p>不具合やアイデアがありましたら、<a href="contact.html">メッセージを送ってください</a>。確認します。</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.ko = {
  intro: `<h2>무료 예스 노 룰렛과 가입 없는 랜덤 생성기</h2>
    <p>클릭 한 번으로 돌리는 무료 예스/노 룰렛이자 랜덤 예스/노 생성기이며, 이름·할 일·상품 등 무엇이든 고르는 맞춤 결정 룰렛도 포함합니다. 겉으로는 간단한 예스/노 스피너지만, 안에는 예스/노/글쎄 모드까지 갖춘 제대로 된 선택 룰렛이 있습니다. 모든 것이 브라우저에서 실행되므로 설치할 것도, 만들 계정도 없습니다.</p>
    <p>빠른 답이 필요하면 예/아니오 탭을, 내 목록을 만들려면 맞춤 돌림판으로 전환하세요. 아래 섹션에서 각 부분이 어떻게 작동하는지 설명합니다.</p>`,
  howto: `<h2>네 단계로 룰렛 사용하기</h2>
    <ol>
      <li><b>배너에 질문을 적으세요.</b> 두 가지 답과 기한이 있는 하나의 결정으로: “내일 아침 기차를 타야 할까?”가 “내 주를 정리해야 할까?”보다 낫습니다. 제목은 수정할 수 있어 돌리는 동안 질문을 보여 줄 수 있습니다.</li>
      <li><b>룰렛을 고르세요.</b> 답이 필요하면 예/아니오 탭에 머물고, 직접 고르려면 맞춤 돌림판을 열어 입력·붙여넣기·가져오기로 항목을 추가하세요. 항목마다 가중치, 이미지, 색상을 넣을 수 있습니다.</li>
      <li><b>한 번 돌리세요.</b> 돌리기를 누르거나 룰렛 가운데를 탭하거나 스페이스바를 누릅니다. 포인터가 당첨 조각을 표시하고 결과가 항목 이름과 함께 창에 나타납니다.</li>
      <li><b>결과를 받아들이거나 다음 회전 규칙을 정하세요.</b> 탈락 모드는 당첨자를 빼서 다음 회전에 반복되지 않게 하고, 누적 모드는 여러 회전의 승수를 세며, 결과 탭에는 CSV로 내보낼 수 있는 기록이 남습니다.</li>
    </ol>
    <p>첫 회전이 중요합니다. 답이 마음에 들지 않아 다시 돌리는 것은 결정을 스스로와의 협상으로 바꾸는 일이며, 바로 그 고리에서 벗어나라고 룰렛이 있는 것입니다.</p>`,
  decided: `<h2>회전 결과는 어떻게 정해지나요</h2>
    <p>각 회전은 먼저 결과를 고른 뒤 그 조각까지 룰렛을 움직입니다. 선택에는 브라우저의 난수 생성기(<code>crypto.getRandomValues</code>)를 사용하며, 예측 불가능한 출력을 위해 설계되었습니다. 지원하지 않는 브라우저에서만 표준 난수 함수로 대체됩니다. 회전 속도, 시간, 포인터의 물리 현상은 시각 효과일 뿐 당첨 조각을 바꾸지 않습니다.</p>
    <p>예스/노 룰렛은 모든 조각의 확률이 같습니다. 맞춤 룰렛에서는 가중치 2인 항목이 가중치 1인 항목보다 두 배 자주 당첨되므로, 일부 선택지를 의도적으로 더 잘 나오게 할 수 있습니다.</p>`,
  maybe: `<h2>예스 노 글쎄 룰렛과 반복 회전</h2>
    <p>기본 룰렛은 확실한 예스 또는 노를 줍니다. 세 번째 옵션을 켜면 예스/노/글쎄 룰렛이 되어 “아직은 아니다”가 정직한 답인 질문에 맞습니다. 세 조각이 같으면 회전마다 각 답의 확률은 3분의 1입니다.</p>
    <p>질문을 끝내고 싶을 때는 예스/노, 생각할 여지를 남기고 싶을 때는 예스/노/글쎄를 쓰세요. “글쎄”도 신호입니다. 선택이 생각보다 덜 중요하거나 정보가 하나 더 필요하다는 뜻인 경우가 많습니다.</p>
    <p>룰렛을 최대 다섯 개까지 동시에 돌려 하나의 결과 대신 집계를 낼 수도 있습니다. 같은 질문을 다섯 번 하고 다수결을 따르는 식입니다. 점수판이 모든 결과를 세고 결과 탭에 CSV로 내보낼 수 있는 기록이 남습니다.</p>`,
  fifty: `<h2>예스 노 룰렛은 정말 50/50인가요?</h2>
    <p>네. 랜덤 예스/노 생성기로서 공정합니다. 룰렛은 크기가 같은 두 조각이고, 각 회전은 브라우저의 안전한 난수 생성기로 50% 확률로 하나를 고릅니다. 지난번에 어디서 멈췄는지, 클릭 세기, 회전 시간은 결과에 영향을 주지 않습니다.</p>
    <p>각 회전은 독립적이므로 과거 결과가 다음 회전을 바꾸지 않습니다. 연속은 생깁니다. 다섯 번 연속 예스는 다섯 번 묶음 약 32개 중 한 번꼴로 나옵니다. 이는 정상적인 무작위성이지 룰렛이 고장 났거나 “이제 노가 나올 차례”라는 뜻이 아닙니다. 일부러 확률을 다르게 하려면 맞춤 룰렛에서 항목 가중치를 높이세요.</p>`,
  coin: `<h2>예스/노 룰렛과 동전 던지기</h2>
    <p>동전과 예스/노 룰렛은 모두 50/50 답을 주므로 빠른 결정에는 둘 다 괜찮습니다. 룰렛에는 동전이 못 하는 일이 있습니다.</p>
    <ul>
      <li><b>두 가지보다 많은 결과.</b> 글쎄를 추가하거나 원하는 만큼 항목이 있는 맞춤 룰렛으로 바꾸세요.</li>
      <li><b>가중 확률.</b> 완전한 50/50이 원하는 답이 아닐 때 한쪽 답이 더 잘 나오게 할 수 있습니다.</li>
      <li><b>보이는 기록.</b> 점수판과 기록이 무엇이 나왔는지 보여 주어 “지난번에 뭐였지?”를 해결합니다.</li>
      <li><b>공유 화면.</b> 그룹이 프로젝터나 휴대폰에서 같은 룰렛을 볼 수 있고 링크로 공유할 수 있습니다.</li>
    </ul>
    <p>주머니에 동전이 있으면 동전이 더 빠릅니다. 그룹이 결정을 보게 하거나, 기록을 남기거나, 예스와 노를 넘어서고 싶을 때는 룰렛이 낫습니다.</p>`,
  custom: `<h2>맞춤 돌림판 만들기</h2>
    <p>맞춤 돌림판 탭을 열어 항목을 입력하세요. 하나씩 입력하거나 텍스트 보기에서 목록 전체를 붙여넣을 수 있으며, 한 줄에 항목 하나 또는 ‘가중치, 이름’을 쉼표로 구분합니다. 항목마다 색상, 이미지, 가중치를 정할 수 있고 숨기기·복제·삭제·드래그 순서 변경도 가능합니다.</p>
    <ul>
      <li><b>가져오기와 내보내기:</b> CSV, TXT, JSON에서 목록을 불러오고 끝나면 목록이나 기록을 내보냅니다.</li>
      <li><b>탈락 모드:</b> 당첨자를 매번 빼서 모두가 정확히 한 번씩 참여합니다. 자리, 발표 순서, 집안일 순번에 적합합니다.</li>
      <li><b>누적 모드:</b> 각 항목이 몇 번 이겼는지 실시간 순위로 보여 줍니다.</li>
      <li><b>미스터리 옵션:</b> 룰렛의 이름이나 결과를 공개 전까지 숨겨 그룹에 긴장감을 줍니다.</li>
      <li><b>섞기, 정렬, 검색</b>으로 긴 목록을 관리할 수 있습니다.</li>
    </ul>`,
  settings: `<h2>설정과 그룹 발표</h2>
    <p>설정을 열어 회전 시간(1~15초), 시작 속도, 대기 중 천천히 회전, 틱·승리 소리·색종이 여부를 바꿀 수 있습니다. 밝은/어두운 테마 전환, 색상 팔레트 선택, 룰렛 제목과 설명 편집도 가능합니다.</p>
    <p>전체 화면 발표 모드는 주변 페이지를 없애 교실 프로젝터나 공유 화면에 좋습니다. 스페이스나 Enter로 돌리고 Esc로 전체 화면을 나갑니다.</p>`,
  share: `<h2>룰렛 공유 또는 삽입</h2>
    <p>공유 버튼으로 룰렛이 담긴 링크를 복사하세요. 목록이 링크 자체에 저장되므로 링크를 연 사람은 계정 없이 같은 룰렛을 봅니다. 웹사이트나 학급 페이지가 있다면 iframe 코드를 복사해 룰렛을 바로 삽입할 수도 있습니다.</p>`,
  stream: `<h2>방송이나 교실에서 사용하기</h2>
    <p>룰렛은 일반 웹페이지이므로 아무것도 설치하지 않고 관객에게 보여 줄 수 있습니다. 라이브 방송은 OBS나 Streamlabs에 브라우저 소스로 추가하고 ‘상호작용’으로 돌리기를 클릭하세요. 교실이나 회의에서는 프로젝터나 공유 화면에서 전체 화면으로 엽니다.</p>
    <p>미스터리 모드로 결과를 공개 전까지 숨기고, 색종이와 소리로 분위기를 띄우세요. 항상 같은 항목이 필요하면 룰렛을 한 번 만들고 공유 링크를 복사해 재사용하세요.</p>`,
  languages: `<h2>10개 언어</h2>
    <p>룰렛은 영어, 스페인어, 프랑스어, 독일어, 포르투갈어, 이탈리아어, 일본어, 한국어, 중국어, 아랍어를 지원하며 아랍어는 오른쪽에서 왼쪽 배치입니다. 브라우저 언어를 골라 선택을 기억하고, 메뉴에서 또는 주소에 <code>?lang=</code>과 언어 코드를 붙여 언제든 바꿀 수 있습니다.</p>`,
  privacy: `<h2>개인정보: 기기에 남는 것</h2>
    <p>목록, 설정, 회전 기록은 내 브라우저에 저장되며 서버로 전송되지 않습니다. 페이지를 한 번 불러오면 오프라인에서도 작동합니다. 분석과 쿠키에 대한 자세한 내용은 <a href="privacy.html">개인정보 처리방침</a>과 <a href="cookies.html">쿠키 정책</a>을 참고하세요.</p>`,
  uses: `<h2>예스/노 룰렛의 좋은 활용</h2>
    <p>어느 답이든 괜찮은 작은 선택에 가장 잘 맞습니다.</p>
    <ul class="pills"><li>오늘 저녁은 외식?</li><li>헬스장 갈까?</li><li>한 화 더 볼까?</li><li>새로운 걸 시도할까?</li><li>게임 시작할까?</li></ul>
    <h3>교실과 팀</h3><p>다음에 답할 사람, 한 판 더 할지, 발표 순서를 탈락 모드로 정하면 같은 사람이 두 번 뽑히지 않습니다.</p>
    <h3>파티 게임과 방송</h3><p>플레이어가 도전을 받을지, 질문에 답할지, 차례를 넘길지 돌려 정하세요. 미스터리 모드로 관객의 긴장감을 높일 수 있습니다.</p>
    <h3>동점 결정</h3><p>두 선택지가 비슷해 정말 고를 수 없을 때 한 번의 회전이 논쟁을 끝냅니다. 결과에 대한 내 반응을 살펴보세요. 그 감정이 유용한 정보인 경우가 많습니다.</p>`,
  tips: `<h2>더 나은 답을 위한 팁</h2>
    <h3>명확한 질문 하나</h3><p>“오늘 저녁 요리할까?”가 “오늘 저녁 뭐 하지?”보다 낫습니다. 예스와 노 모두 현실적이고 받아들일 수 있는 답이어야 합니다.</p>
    <h3>돌리기 전에 규칙 정하기</h3><p>첫 결과로 끝낼지, 세 번 중 두 번 이기는 방식으로 할지 미리 정하세요. 규칙이 없으면 원하는 답이 나올 때까지 계속 돌리기 쉽습니다.</p>
    <h3>내 반응 알아차리기</h3><p>룰렛이 노라고 했는데 아쉽다면 원하는 것을 알게 된 것입니다. 룰렛을 따르거나 그 감정을 따르면 됩니다.</p>
    <h3>위험을 낮게 유지하기</h3><p>건강, 안전, 돈, 법률 결정에 무작위 결과를 쓰지 마세요. 그런 일에는 신뢰할 수 있는 정보와 전문가 조언이 필요합니다.</p>
    <p>긴 버전이 필요하면 <a href="post-how-to-use-a-yes-no-wheel.html">예스/노 룰렛 사용법</a>에서 질문 작성과 돌리기 전 두 답을 시험하는 방법을 다룹니다.</p>`,
  faq: `<h2>자주 묻는 질문</h2>
    <details><summary>예스/노 룰렛은 무작위인가요?</summary><p>네. 각 회전은 브라우저의 안전한 난수 생성기로 결과를 고른 뒤 그 조각까지 룰렛이 움직입니다. 애니메이션은 결과에 영향을 주지 않습니다.</p></details>
    <details><summary>정말 50/50인가요?</summary><p>네. 크기가 같은 두 조각이고 각 회전에서 두 답의 확률이 같습니다. 이전 결과는 다음 회전에 영향을 주지 않습니다.</p></details>
    <details><summary>동전 던지기와 무엇이 다른가요?</summary><p>둘 다 50/50 답을 줍니다. 룰렛은 글쎄 추가, 확률 가중치, 기록 저장, 그룹 화면 표시가 가능합니다.</p></details>
    <details><summary>라이브 방송에 쓸 수 있나요?</summary><p>네. OBS나 Streamlabs에 브라우저 소스로 추가하고 ‘상호작용’으로 돌리기를 클릭하세요. 전체 화면은 교실과 회의에도 좋습니다.</p></details>
    <details><summary>같은 질문으로 여러 번 돌려도 되나요?</summary><p>원하는 만큼 돌릴 수 있습니다. 더 공정하게 하려면 첫 회전을 받아들이거나 세 번 중 두 번으로 하는 규칙을 먼저 정하세요.</p></details>
    <details><summary>일부 항목이 더 잘 나오게 할 수 있나요?</summary><p>네, 맞춤 돌림판에서 가능합니다. 항목 가중치를 높이면 더 넓은 조각을 차지하고 더 자주 이깁니다.</p></details>
    <details><summary>내 이름이나 파일 목록을 쓸 수 있나요?</summary><p>네. 직접 입력하거나 붙여넣거나 CSV, TXT, JSON 파일을 가져올 수 있습니다. 항목마다 색상이나 이미지를 넣을 수도 있습니다.</p></details>
    <details><summary>중요한 결정에 써도 되나요?</summary><p>아니요. 재미와 가벼운 선택을 위한 도구입니다. 중요한 일에는 좋은 정보와 전문가 조언을 따르세요.</p></details>
    <details><summary>오프라인에서도 되고 데이터는 안전한가요?</summary><p>페이지를 불러오면 브라우저에서 작동합니다. 목록, 설정, 기록은 기기에 남습니다.</p></details>
    <details><summary>무료 룰렛 생성기인가요?</summary><p>네. 예스/노 룰렛 외에 맞춤 룰렛이나 이름, 숫자, 음식, 색상용 룰렛도 쓸 수 있습니다. 모두 무료이고 가입이 필요 없습니다.</p></details>
    <details><summary>예스/노 생성기란 무엇인가요?</summary><p>무작위로 예스 또는 노 답을 주는 도구입니다. 이 룰렛은 돌려서 답합니다. 질문하고 돌리면 50/50 결과가 나옵니다. 세 번째 답이 필요하면 예스/노/글쎄 룰렛으로 바꾸세요.</p></details>
    <details><summary>비용이 있나요?</summary><p>아니요. 무료이며 계정도 필요 없습니다.</p></details>`,
  more: `<h2>더 많은 룰렛 생성기</h2>
    <p>예스/노 외에도 이 사이트는 어떤 목록에도 쓸 수 있는 무료 룰렛 생성기입니다. 맞는 것을 골라 돌리기 전에 편집하세요.</p>
    <ul>
      <li><a href="custom-picker-wheel.html">맞춤 돌림판</a>: 내 항목, 색상, 가중치, 이미지.</li>
      <li><a href="random-name-picker.html">이름 룰렛</a>: 반, 추첨, 팀을 위한 무작위 이름.</li>
      <li><a href="random-number-generator.html">숫자 룰렛</a>: 1~20 또는 원하는 범위에서 숫자 선택.</li>
      <li><a href="random-food-picker.html">음식 룰렛</a>: 무엇을 먹을지 결정.</li>
      <li><a href="random-color-generator.html">색상 룰렛</a>: 미술, 공예, 게임용 무작위 색상.</li>
    </ul>
    <p><a href="tools.html">모든 도구</a> 보기.</p>`,
  contact: `<h2>의견을 알려 주세요</h2>
    <p>버그를 찾았거나 아이디어가 있나요? <a href="contact.html">메시지를 보내 주세요</a>. 확인하겠습니다.</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.zh = {
  intro: `<h2>免费是/否转盘与免注册随机生成器</h2>
    <p>这是一个一键旋转的免费是/否转盘和随机是/否生成器，同时也是一个完整的自定义决策转盘，可用于名字、任务、奖品或任何需要选择的内容。表面上是简单的是/否转盘，内部却提供完整的选择转盘，包括是/否/也许模式。一切都在浏览器中运行，无需安装，也无需创建账户。</p>
    <p>需要快速答案时使用“是/否转盘”标签，想建立自己的列表时切换到“自定义转盘”。下面各部分会说明每项功能如何运作。</p>`,
  howto: `<h2>四步使用转盘</h2>
    <ol>
      <li><b>在横幅中写下问题。</b> 只做一个决定，两个答案，并设定时间范围：问“我明天该坐早班车吗？”而不是“我该整理这一周吗？”。标题可以编辑，旋转时转盘能显示问题。</li>
      <li><b>选择转盘。</b> 想要答案就留在“是/否”标签，想自己设定就打开“自定义转盘”，输入、粘贴或导入选项。每个选项可以带有权重、图片和颜色。</li>
      <li><b>只转一次。</b> 点击“开始”、点转盘中心，或按空格键。指针标出中奖扇区，结果会连同选项名称弹出。</li>
      <li><b>接受结果，或为下一次旋转设定规则。</b> 淘汰模式会移除中奖者，让下一次不再重复；累计模式统计多次旋转的胜出次数；结果标签保留可导出为 CSV 的历史记录。</li>
    </ol>
    <p>第一次旋转才算数。因为答案不合心意就再转，会把决定变成与自己的讨价还价，而这正是转盘要打破的循环。</p>`,
  decided: `<h2>旋转结果如何决定</h2>
    <p>每次旋转先选出结果，再让转盘动画停在该扇区。选择使用浏览器的随机数生成器（<code>crypto.getRandomValues</code>），它专为不可预测的输出设计；只有浏览器不支持时才退回标准随机函数。旋转速度、时长和指针的物理效果只是视觉表现，不会改变哪个扇区获胜。</p>
    <p>在是/否转盘中，每个扇区机会相同。在自定义转盘中，权重为 2 的选项获胜概率是权重为 1 的两倍，因此你可以有意让某些选择更容易出现。</p>`,
  maybe: `<h2>是/否/也许转盘与重复旋转</h2>
    <p>默认转盘给出明确的是或否。开启第三个选项后，它就成为是/否/也许转盘，适合“还没到时候”也是诚实答案的问题，例如“我该明天再决定吗？”。三个扇区相等时，每次旋转每个答案的机会都是三分之一。</p>
    <p>想让转盘结束一个问题时用是/否；想要一个留有思考空间的推动时用是/否/也许。“也许”本身就是信号：它常说明这个选择没有想象中重要，或者你还需要一条信息。</p>
    <p>你也可以同时旋转最多五个转盘，得到统计而不是单一结果，例如把同一个问题问五次并遵循多数。计分板会统计每个结果，结果标签保留可导出的历史记录。</p>`,
  fifty: `<h2>是/否转盘真的是 50/50 吗？</h2>
    <p>是的。作为随机是/否生成器，它是公平的。转盘有两个大小相同的扇区，每次旋转都通过浏览器的安全随机数生成器以 50% 的概率选择其中一个。结果不取决于上次停在哪里、点击力度或旋转时长。</p>
    <p>每次旋转相互独立，过去的结果不会改变下一次。连续结果仍会出现：连续五次“是”大约每 32 组五次旋转出现一次。这是正常的随机性，不代表转盘坏了，也不代表“该轮到否了”。如果想故意设置不均等概率，请建立自定义转盘并提高某个选项的权重。</p>`,
  coin: `<h2>是/否转盘与抛硬币</h2>
    <p>抛硬币和是/否转盘都给出 50/50 的答案，所以快速决定时两者都可以。转盘还能做到硬币做不到的事。</p>
    <ul>
      <li><b>多于两个结果。</b> 加入“也许”，或切换到可有任意选项的自定义转盘。</li>
      <li><b>加权概率。</b> 当纯粹的 50/50 不是你想要的，可以让某个答案更容易出现。</li>
      <li><b>可见记录。</b> 计分板和历史记录显示转出了什么，解决“上次是什么来着？”。</li>
      <li><b>共享屏幕。</b> 一群人可以在投影仪或手机上看到同一个转盘，你也可以用链接分享。</li>
    </ul>
    <p>口袋里有硬币时抛硬币更快。想让一群人看到决定、保留记录，或超越“是”和“否”，转盘更合适。</p>`,
  custom: `<h2>建立自定义转盘</h2>
    <p>打开“自定义转盘”标签输入自己的选项。你可以逐条输入，也可以在文本视图中粘贴整个列表：每行一个选项，或用逗号分隔权重和名称。每个选项都可以有自己的颜色、图片和权重，还可以隐藏、复制、删除或拖动排序。</p>
    <ul>
      <li><b>导入与导出：</b> 从 CSV、TXT 或 JSON 文件载入列表，完成后导出列表或旋转历史。</li>
      <li><b>淘汰模式：</b> 每次抽中后移除获胜者，让每个人正好参与一次。适合座位、发言顺序和家务轮值。</li>
      <li><b>累计模式：</b> 实时显示每个选项获胜次数的排行榜。</li>
      <li><b>神秘选项：</b> 隐藏转盘上的名称，或把结果留到揭晓时，为群体制造悬念。</li>
      <li><b>打乱、排序和搜索</b> 让长列表更易管理。</li>
    </ul>`,
  settings: `<h2>设置与向群体展示</h2>
    <p>打开设置可以调整旋转时长（1 到 15 秒）、起始速度、待机时是否缓慢旋转，以及滴答声、胜利音效和彩纸。你还可以切换浅色/深色主题、选择配色，并编辑转盘标题和描述。</p>
    <p>全屏演示模式会隐藏周围页面，适合教室投影仪或共享屏幕。按空格或回车旋转，按 Esc 退出全屏。</p>`,
  share: `<h2>分享或嵌入你的转盘</h2>
    <p>使用“分享”按钮复制包含转盘的链接。列表保存在链接本身中，任何人打开都能看到同一个转盘，无需账户。如果你有网站或班级页面，也可以复制 iframe 代码直接嵌入转盘。</p>`,
  stream: `<h2>在直播或课堂中使用转盘</h2>
    <p>因为转盘是普通网页，你可以不安装任何东西就展示给观众。直播时，把页面添加为 OBS 或 Streamlabs 的浏览器源，并使用“交互”功能点击“开始”。课堂或会议中，可在投影仪或共享屏幕上全屏打开。</p>
    <p>开启神秘模式，把结果隐藏到揭晓时，并保留彩纸和音效来活跃气氛。如果每次都需要同一组选项，建立一次转盘，复制分享链接并重复使用。</p>`,
  languages: `<h2>十种语言</h2>
    <p>转盘支持英语、西班牙语、法语、德语、葡萄牙语、意大利语、日语、韩语、中文和阿拉伯语，阿拉伯语采用从右到左布局。它会根据浏览器选择语言、记住你的选择，你也可以随时从菜单切换，或在地址后添加 <code>?lang=</code> 和语言代码。</p>`,
  privacy: `<h2>隐私：什么留在你的设备上</h2>
    <p>你的列表、设置和旋转历史保存在自己的浏览器中，不会发送到服务器；页面加载后转盘还能离线工作。有关本站分析和 Cookie 的详情，请参阅<a href="privacy.html">隐私政策</a>和<a href="cookies.html">Cookie 政策</a>。</p>`,
  uses: `<h2>是/否转盘的好用场景</h2>
    <p>转盘最适合两个答案都可以接受的小选择：</p>
    <ul class="pills"><li>今晚出去吃？</li><li>去健身房？</li><li>再看一集？</li><li>尝试新东西？</li><li>开始游戏？</li></ul>
    <h3>课堂与团队</h3><p>决定谁下一个回答、是否再来一轮，或用淘汰模式安排发言顺序，确保没有人被抽中两次。</p>
    <h3>派对游戏与直播</h3><p>旋转决定玩家接受挑战、回答问题还是跳过。用神秘模式为观众制造悬念。</p>
    <h3>打破平局</h3><p>两个选项很接近而你真的无法选择时，一次旋转就能结束争论。注意自己对结果的感受，因为你的反应往往是有用信息。</p>`,
  tips: `<h2>获得更好答案的建议</h2>
    <h3>问一个清楚的问题</h3><p>“我今晚做饭吗？”比“我今晚做什么？”更有效。是和不都必须是真实、可接受的答案。</p>
    <h3>旋转前先定规则</h3><p>提前决定第一次结果算数，还是三局两胜。没有规则时，人很容易一直转，直到听到自己想听的答案。</p>
    <h3>留意自己的反应</h3><p>如果转盘说“不”而你感到失望，你就知道自己想要什么了。你可以跟随转盘，也可以跟随这种感觉。</p>
    <h3>保持低风险</h3><p>不要把随机结果用于健康、安全、金钱或法律决定。这些事需要可靠信息和专业人士建议。</p>
    <p>想要详细版本？<a href="post-how-to-use-a-yes-no-wheel.html">如何使用是/否转盘</a>介绍了如何写问题，并在旋转前检验两个答案。</p>`,
  faq: `<h2>常见问题</h2>
    <details><summary>是/否转盘是随机的吗？</summary><p>是的。每次旋转先用浏览器的安全随机数生成器随机选出结果，再让转盘动画停在该扇区。动画不会影响结果。</p></details>
    <details><summary>真的是 50/50 吗？</summary><p>是的。转盘有两个相同大小的扇区，每次旋转给每个答案相同机会。之前的结果不会影响下一次。</p></details>
    <details><summary>和抛硬币有什么不同？</summary><p>两者都给出 50/50 的答案。转盘还可以加入“也许”、设置权重、保留历史，并在屏幕上向一群人展示决定。</p></details>
    <details><summary>可以在直播中使用吗？</summary><p>可以。把页面添加为 OBS 或 Streamlabs 的浏览器源，并用“交互”点击“开始”。全屏模式也适合课堂和会议。</p></details>
    <details><summary>同一个问题可以转多次吗？</summary><p>想转多少次都可以。想要更公平，请先定规则，例如接受第一次结果或三局两胜。</p></details>
    <details><summary>可以让某些选项更容易出现吗？</summary><p>可以，在自定义转盘中提高选项权重，它就会占据更大扇区并更常获胜。</p></details>
    <details><summary>可以使用自己的名字或文件列表吗？</summary><p>可以。输入或粘贴选项，或导入 CSV、TXT、JSON 文件。还可以给每个选项添加颜色或图片。</p></details>
    <details><summary>应该用它做重要决定吗？</summary><p>不应该。它面向娱乐和低风险选择。严肃事情请依赖可靠信息和专业建议。</p></details>
    <details><summary>能离线使用吗？我的数据私密吗？</summary><p>页面加载后即可在浏览器中运行。列表、设置和历史都留在你的设备上。</p></details>
    <details><summary>这是免费的转盘生成器吗？</summary><p>是的。除了是/否转盘，你还可以建立自定义转盘，或使用名字、数字、食物和颜色的现成转盘。全部免费且无需注册。</p></details>
    <details><summary>什么是是/否生成器？</summary><p>是/否生成器会给出随机的“是”或“否”答案。这个转盘通过旋转完成：提问、点击开始，得到 50/50 的结果。想要第三个答案就切换到是/否/也许转盘。</p></details>
    <details><summary>收费吗？</summary><p>不收费。转盘免费且不需要账户。</p></details>`,
  more: `<h2>更多转盘生成器</h2>
    <p>除了是/否，这个网站还是适用于任何列表的免费转盘生成器。选择合适的一个，旋转前先编辑：</p>
    <ul>
      <li><a href="custom-picker-wheel.html">自定义转盘</a>：自己的选项、颜色、权重和图片。</li>
      <li><a href="random-name-picker.html">名字转盘</a>：为班级、抽奖和团队随机选名。</li>
      <li><a href="random-number-generator.html">数字转盘</a>：从 1 到 20 或自定范围中选数字。</li>
      <li><a href="random-food-picker.html">食物转盘</a>：决定吃什么。</li>
      <li><a href="random-color-generator.html">颜色转盘</a>：为美术、手工和游戏随机选色。</li>
    </ul>
    <p>查看<a href="tools.html">所有工具</a>。</p>`,
  contact: `<h2>告诉我们你的想法</h2>
    <p>发现错误或有建议？<a href="contact.html">给我们留言</a>，我们会查看。</p>`
};

window.I18NC = window.I18NC || {};
I18NC.guide = I18NC.guide || {};
I18NC.guide.ar = {
  intro: `<h2>عجلة نعم أو لا المجانية ومولّد عشوائي بدون تسجيل</h2>
    <p>هذه عجلة نعم أو لا ومولّد عشوائي لنعم/لا يعمل بنقرة واحدة، مع عجلة قرارات مخصصة للأسماء أو المهام أو الجوائز أو أي شيء تريد الاختيار بينه. عجلة نعم/لا بسيطة من الخارج، وعجلة اختيار كاملة من الداخل، بما فيها وضع نعم/لا/ربما. كل شيء يعمل في متصفحك: لا شيء لتثبيته ولا حساب لإنشائه.</p>
    <p>استخدم تبويب عجلة نعم/لا لإجابة سريعة، أو بدّل إلى عجلة مخصصة لبناء قائمتك. تشرح الأقسام التالية كيف يعمل كل جزء قبل أن تدير العجلة.</p>`,
  howto: `<h2>كيف تستخدم العجلة في أربع خطوات</h2>
    <ol>
      <li><b>اكتب السؤال في الشريط العلوي.</b> قرار واحد بإجابتين ومدى زمني: «هل آخذ القطار المبكر غدًا؟» أفضل من «هل أرتب أسبوعي؟». العنوان قابل للتعديل، لذا يمكن للعجلة أن تعرض السؤال أثناء الدوران.</li>
      <li><b>اختر العجلة.</b> ابقَ في تبويب نعم/لا لإجابة، أو افتح عجلة مخصصة واكتب الخيارات أو الصقها أو استوردها. يمكن لكل خيار أن يحمل وزنًا وصورة ولونًا.</li>
      <li><b>أدِر العجلة مرة واحدة.</b> اضغط «أدِر»، أو انقر وسط العجلة، أو استخدم شريط المسافة. يشير المؤشر إلى الشريحة الفائزة وتظهر النتيجة في نافذة مع اسم الخيار.</li>
      <li><b>اقبل النتيجة أو حدّد قاعدة لدورة أخرى.</b> يزيل وضع الإقصاء الفائز كي لا يتكرر في الدورة التالية، ويجمع وضع التراكم الانتصارات عبر عدة دورات، ويحفظ تبويب النتائج سجلًا يمكن تصديره بصيغة CSV.</li>
    </ol>
    <p>الدورة الأولى هي التي تُحتسب. إعادة الدوران لأن الإجابة لم تعجبك تحوّل القرار إلى مفاوضة مع نفسك، وهي الحلقة التي وُجدت العجلة لكسرها.</p>`,
  decided: `<h2>كيف تُحدَّد نتيجة الدوران</h2>
    <p>كل دورة تختار النتيجة أولًا، ثم تحرّك العجلة حتى تلك الشريحة. يستخدم الاختيار مولّد الأرقام العشوائية في متصفحك (<code>crypto.getRandomValues</code>) المصمم لنتائج غير متوقعة، ولا يلجأ إلى دالة عشوائية قياسية إلا إذا لم يدعمها متصفحك. سرعة الدوران ومدته وحركة المؤشر مرئية فقط، ولا تغيّر الشريحة الفائزة.</p>
    <p>في عجلة نعم/لا لكل شريحة الفرصة نفسها. وفي عجلة مخصصة، يكون الخيار بوزن 2 أكثر احتمالًا للفوز بمرتين من الخيار بوزن 1، فيمكنك جعل بعض الخيارات أكثر احتمالًا عن قصد.</p>`,
  maybe: `<h2>عجلة نعم/لا/ربما والدورات المتكررة</h2>
    <p>تعطي العجلة الافتراضية «نعم» أو «لا» حاسمًا. فعّل الخيار الثالث لتصبح عجلة نعم/لا/ربما، وهي مناسبة عندما يكون «ليس بعد» إجابة عادلة، مثل «هل أقرر غدًا؟». مع ثلاث شرائح متساوية، يكون لكل إجابة احتمال الثلث في كل دورة.</p>
    <p>استخدم نعم/لا عندما تريد من العجلة حسم سؤال، ونعم/لا/ربما عندما تريد دفعة تترك مجالًا للتفكير. «ربما» إشارة بحد ذاتها: غالبًا تعني أن الاختيار أقل أهمية مما ظننت أو أنك تحتاج معلومة إضافية.</p>
    <p>يمكنك أيضًا إدارة ما يصل إلى خمس عجلات معًا للحصول على إحصاء بدل نتيجة واحدة، مثل طرح السؤال نفسه خمس مرات واتباع الأغلبية. تحسب لوحة النتائج كل نتيجة ويحفظ تبويب النتائج سجلًا قابلًا للتصدير.</p>`,
  fifty: `<h2>هل عجلة نعم أو لا حقًا 50/50؟</h2>
    <p>نعم. كمولّد عشوائي لنعم/لا فهي عادلة. للعجلة شريحتان متساويتان، وكل دورة تختار واحدة باحتمال 50% عبر مولّد الأرقام الآمن في متصفحك. لا تعتمد النتيجة على مكان توقفها سابقًا أو قوة النقر أو مدة الدوران.</p>
    <p>كل دورة مستقلة، فالنتائج السابقة لا تغيّر التالية. مع ذلك تحدث السلاسل: خمس «نعم» متتالية تظهر نحو مرة كل 32 سلسلة من خمس دورات. هذه عشوائية طبيعية، ليست عجلة معطلة ولا «لا مستحقة». إذا أردت احتمالات غير متساوية عن قصد، أنشئ عجلة مخصصة وزد وزن خيار.</p>`,
  coin: `<h2>عجلة نعم/لا مقابل رمي العملة</h2>
    <p>تعطي العملة وعجلة نعم/لا إجابة 50/50، لذا أي منهما يكفي لقرار سريع. لكن العجلة تضيف ما لا تستطيعه العملة.</p>
    <ul>
      <li><b>أكثر من نتيجتين.</b> أضف «ربما» أو انتقل إلى عجلة مخصصة بأي عدد من الخيارات.</li>
      <li><b>احتمالات موزونة.</b> اجعل إجابة أكثر احتمالًا عندما لا تريد 50/50 صريحًا.</li>
      <li><b>سجل مرئي.</b> تُظهر لوحة النتائج والسجل ما اختارته العجلة، فتحل سؤال «ماذا قالت المرة الماضية؟».</li>
      <li><b>شاشة مشتركة.</b> يمكن لمجموعة مشاهدة العجلة نفسها على جهاز عرض أو هاتف، ويمكنك مشاركتها برابط.</li>
    </ul>
    <p>العملة أسرع إذا كانت في جيبك. والعجلة أفضل عندما تريد أن ترى المجموعة القرار، أو حفظ سجل، أو تجاوز نعم ولا.</p>`,
  custom: `<h2>أنشئ عجلة اختيار مخصصة</h2>
    <p>افتح تبويب عجلة مخصصة لإدخال خياراتك. اكتبها واحدًا واحدًا أو الصق قائمة كاملة في عرض النص، بخيار في كل سطر أو وزن واسم يفصل بينهما فاصلة. يمكن لكل خيار لونه وصورته ووزنه، ويمكنك إخفاء الخيارات أو تكرارها أو حذفها أو سحبها لإعادة ترتيبها.</p>
    <ul>
      <li><b>الاستيراد والتصدير:</b> حمّل قائمة من ملف CSV أو TXT أو JSON، وصدّر قائمتك أو السجل عند الانتهاء.</li>
      <li><b>وضع الإقصاء:</b> أزل كل فائز بعد اختياره ليشارك الجميع مرة واحدة بالضبط. مناسب للمقاعد وترتيب العروض ومناوبات المهام.</li>
      <li><b>وضع التراكم:</b> احتفظ بلوحة متصدرين مباشرة لعدد مرات فوز كل خيار.</li>
      <li><b>خيارات غامضة:</b> أخفِ الأسماء على العجلة أو النتيجة حتى الكشف، لإضافة تشويق للمجموعة.</li>
      <li><b>الخلط والفرز والبحث</b> تساعد في القوائم الطويلة.</li>
    </ul>`,
  settings: `<h2>الإعدادات والعرض أمام مجموعة</h2>
    <p>افتح الإعدادات لتغيير مدة الدوران (من 1 إلى 15 ثانية)، وسرعة البداية، والدوران البطيء أثناء الانتظار، وتشغيل صوت النقر أو الفوز أو القصاصات. يمكنك التبديل بين المظهر الفاتح والداكن، واختيار لوحة ألوان، وتعديل عنوان العجلة ووصفها.</p>
    <p>يزيل وضع العرض بملء الشاشة الصفحة المحيطة، وهو مناسب لجهاز عرض في الصف أو شاشة مشتركة. اضغط المسافة أو Enter للدوران وEsc للخروج من ملء الشاشة.</p>`,
  share: `<h2>شارك عجلتك أو ضمّنها</h2>
    <p>استخدم زر المشاركة لنسخ رابط يحتوي عجلتك. تُحفظ القائمة في الرابط نفسه، فيرى من يفتحه العجلة نفسها دون حساب. وإذا كان لديك موقع أو صفحة صف، يمكنك أيضًا نسخ مقتطف iframe وتضمين العجلة مباشرة.</p>`,
  stream: `<h2>استخدم العجلة في البث أو الصف</h2>
    <p>لأن العجلة صفحة ويب عادية، يمكنك عرضها على جمهور دون تثبيت أي شيء. للبث المباشر، أضف الصفحة كمصدر متصفح في OBS أو Streamlabs واستخدم خيار التفاعل للنقر على «أدِر». للصف أو الاجتماع، افتحها بملء الشاشة على جهاز عرض أو شاشة مشتركة.</p>
    <p>فعّل الوضع الغامض لإخفاء النتيجة حتى الكشف، وأبقِ القصاصات والأصوات للحظة أكثر حيوية. إذا احتجت الخيارات نفسها كل مرة، أنشئ العجلة مرة واحدة وانسخ رابط المشاركة وأعد استخدامه.</p>`,
  languages: `<h2>عشر لغات</h2>
    <p>العجلة متاحة بالإنجليزية والإسبانية والفرنسية والألمانية والبرتغالية والإيطالية واليابانية والكورية والصينية والعربية، مع تخطيط من اليمين إلى اليسار للعربية. تختار لغة حسب متصفحك وتتذكر اختيارك، ويمكنك التبديل في أي وقت من القائمة أو بإضافة <code>?lang=</code> ورمز اللغة إلى العنوان.</p>`,
  privacy: `<h2>الخصوصية: ما يبقى على جهازك</h2>
    <p>تُحفظ قوائمك وإعداداتك وسجل دورانك في متصفحك ولا تُرسل إلى أي خادم، وتستمر العجلة في العمل دون اتصال بعد تحميل الصفحة. راجع <a href="privacy.html">سياسة الخصوصية</a> و<a href="cookies.html">سياسة ملفات تعريف الارتباط</a> لتفاصيل التحليلات وملفات تعريف الارتباط في هذا الموقع.</p>`,
  uses: `<h2>استخدامات جيدة لعجلة نعم أو لا</h2>
    <p>تناسب العجلة أفضل الاختيارات الصغيرة التي تكون فيها كلتا الإجابتين مقبولتين:</p>
    <ul class="pills"><li>نأكل خارجًا الليلة؟</li><li>أذهب إلى النادي؟</li><li>حلقة أخرى؟</li><li>أجرب شيئًا جديدًا؟</li><li>أبدأ اللعبة؟</li></ul>
    <h3>الصفوف والفرق</h3><p>حدّد من يجيب تاليًا، أو هل تُلعب جولة أخرى، أو ترتيب العروض بوضع الإقصاء كي لا يُختار أحد مرتين.</p>
    <h3>ألعاب الحفلات والبث</h3><p>أدِر العجلة لتقرير هل يقبل اللاعب التحدي أو يجيب عن السؤال أو يمرر الدور. استخدم الوضع الغامض لبناء التشويق.</p>
    <h3>حسم التعادل</h3><p>عندما يقترب خياران ولا تستطيع الاختيار حقًا، تنهي دورة واحدة الجدال. انتبه إلى شعورك تجاه النتيجة، فتفاعلك غالبًا معلومة مفيدة.</p>`,
  tips: `<h2>نصائح لإجابة أفضل</h2>
    <h3>اطرح سؤالًا واضحًا</h3><p>«هل أطبخ الليلة؟» أفضل من «ماذا أفعل الليلة؟». يجب أن تكون «نعم» و«لا» إجابتين حقيقيتين مقبولتين.</p>
    <h3>حدّد قاعدتك قبل الدوران</h3><p>قرّر مسبقًا هل النتيجة الأولى نهائية أم ستلعب أفضل ثلاث. بدون قاعدة يسهل الاستمرار في الدوران حتى تسمع ما تريد.</p>
    <h3>لاحظ رد فعلك</h3><p>إذا قالت العجلة «لا» وشعرت بخيبة أمل، فقد عرفت ما تريد. يمكنك اتباع العجلة أو اتباع ذلك الشعور.</p>
    <h3>أبقِ المخاطر منخفضة</h3><p>لا تستخدم نتيجة عشوائية لقرارات الصحة أو السلامة أو المال أو القانون. استخدم معلومات موثوقة واستشارة مختص.</p>
    <p>تريد النسخة الطويلة؟ <a href="post-how-to-use-a-yes-no-wheel.html">كيف تستخدم عجلة نعم أو لا</a> يشرح كتابة السؤال واختبار الإجابتين قبل الدوران.</p>`,
  faq: `<h2>الأسئلة الشائعة</h2>
    <details><summary>هل عجلة نعم أو لا عشوائية؟</summary><p>نعم. كل دورة تختار النتيجة عشوائيًا بمولّد الأرقام الآمن في متصفحك، ثم تتحرك العجلة إلى تلك الشريحة. لا تؤثر الحركة في النتيجة.</p></details>
    <details><summary>هل هي حقًا 50/50؟</summary><p>نعم. لها شريحتان متساويتان، وكل دورة تعطي كل إجابة الفرصة نفسها. النتائج السابقة لا تؤثر في التالية.</p></details>
    <details><summary>ما الفرق بينها وبين رمي العملة؟</summary><p>كلتاهما تعطي إجابة 50/50. العجلة تتيح أيضًا إضافة «ربما»، ووزن الاحتمالات، وحفظ السجل، وعرض القرار على مجموعة عبر شاشة.</p></details>
    <details><summary>هل يمكن استخدامها في بث مباشر؟</summary><p>نعم. أضف الصفحة كمصدر متصفح في OBS أو Streamlabs واستخدم التفاعل للنقر على «أدِر». ملء الشاشة مناسب أيضًا للصفوف والاجتماعات.</p></details>
    <details><summary>هل يمكنني الدوران أكثر من مرة للسؤال نفسه؟</summary><p>يمكنك الدوران كما تشاء. لقرار أكثر عدلًا، اختر القاعدة أولًا، مثل قبول الدورة الأولى أو أفضل ثلاث.</p></details>
    <details><summary>هل يمكن جعل بعض الخيارات أكثر احتمالًا؟</summary><p>نعم، في عجلة مخصصة. امنح الخيار وزنًا أعلى فيأخذ مساحة أكبر ويفوز أكثر.</p></details>
    <details><summary>هل يمكن استخدام أسماء خاصة أو قائمة من ملف؟</summary><p>نعم. اكتب الخيارات أو الصقها، أو استورد ملف CSV أو TXT أو JSON. ويمكنك إضافة لون أو صورة لكل خيار.</p></details>
    <details><summary>هل يجب استخدامها لقرارات مهمة؟</summary><p>لا. هي للترفيه والاختيارات منخفضة المخاطر. للأمور الجدية اعتمد على معلومات جيدة واستشارة مختص.</p></details>
    <details><summary>هل تعمل دون اتصال وهل بياناتي خاصة؟</summary><p>بعد تحميل الصفحة تعمل في متصفحك. تبقى قوائمك وإعداداتك وسجلك على جهازك.</p></details>
    <details><summary>هل هذا مولّد عجلات مجاني؟</summary><p>نعم. إضافة إلى عجلة نعم أو لا، يمكنك بناء عجلة مخصصة أو استخدام عجلات جاهزة للأسماء والأرقام والطعام والألوان. كلها مجانية وبدون تسجيل.</p></details>
    <details><summary>ما هو مولّد نعم أو لا؟</summary><p>مولّد نعم أو لا يعطيك إجابة عشوائية بنعم أو لا. هذه العجلة تفعل ذلك بالدوران: اطرح سؤالًا، اضغط أدِر، واحصل على نتيجة 50/50. بدّل إلى عجلة نعم/لا/ربما لإجابة ثالثة.</p></details>
    <details><summary>هل هناك تكلفة؟</summary><p>لا. العجلة مجانية ولا تحتاج حسابًا.</p></details>`,
  more: `<h2>المزيد من مولّدات العجلات</h2>
    <p>إلى جانب نعم أو لا، هذا الموقع مولّد عجلات مجاني لأي قائمة. اختر المناسب وعدّله قبل الدوران:</p>
    <ul>
      <li><a href="custom-picker-wheel.html">عجلة مخصصة</a>: خياراتك وألوانك وأوزانك وصورك.</li>
      <li><a href="random-name-picker.html">عجلة الأسماء</a>: اختر اسمًا عشوائيًا للصفوف والسحوبات والفرق.</li>
      <li><a href="random-number-generator.html">عجلة الأرقام</a>: اختر رقمًا من 1 إلى 20 أو من نطاقك.</li>
      <li><a href="random-food-picker.html">عجلة الطعام</a>: قرّر ماذا تأكل.</li>
      <li><a href="random-color-generator.html">عجلة الألوان</a>: اختر لونًا عشوائيًا للفن والأعمال اليدوية والألعاب.</li>
    </ul>
    <p>اطّلع على <a href="tools.html">كل الأدوات</a>.</p>`,
  contact: `<h2>أخبرنا برأيك</h2>
    <p>وجدت خطأ أو لديك فكرة؟ <a href="contact.html">أرسل لنا رسالة</a> وسننظر فيها.</p>`
};
