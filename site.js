(()=>{function start(){const root=document.documentElement;if(root.hasAttribute("data-ytc-owner"))return;root.setAttribute("data-ytc-owner","3");
const packs={"en":{"queue":"Add to queue","later":"Save to Watch Later","playlist":"Save to playlist","download":"Download","share":"Share","interest":"Not interested","recommend":"Don't recommend channel","report":"Report","clip":"Clip","thanks":"Thanks","save":"Save","removeLater":"Remove from Watch Later","copy":"Copy clean link","thumb":"View thumbnail","saveThumb":"Download thumbnail","remind":"Remind me later","snooze":"Temporarily hide","similar":"Search similar videos","search":"Search this channel","folder":"Add channel to folder","Player":"Player","Feed":"Feed","Folders":"Folders","Time":"Time","Menu":"Menu","on":"Master power","hide":"Hide","bookmarks":"Timestamp bookmarks","pauseTimer":"Pause timer","cinema":"Cinema mode","frames":"Frame controls","oled":"OLED mode","stats":"Track watch time","shorts":"Shorts","watched":"Watched videos","threshold":"Watched threshold","live":"Live streams","upcoming":"Upcoming premieres","preview":"Disable video previews","refresh":"Homepage refresh button","minimum":"Minimum views","black":"Keyword blacklist","spoilers":"Spoiler protection","cancel":"Cancel","start":"Start","delete":"Delete","all":"All subscriptions","today":"Today","top":"Top channels","clear":"Clear watch history","added":"Added buttons","newfolder":"New folder","off":"Master power is off. Choose features, then turn it on below.","liveBadge":"LIVE","upcomingBadge":"Premieres","viewWord":"views"},"zh-CN":{"queue":"添加到播放队列","later":"保存到稍后观看","playlist":"保存到播放列表","download":"下载","share":"分享","interest":"不感兴趣","recommend":"不推荐此频道","report":"举报","clip":"剪辑","thanks":"感谢","save":"保存","removeLater":"从稍后观看中移除","copy":"复制纯净链接","thumb":"查看缩略图","saveThumb":"下载缩略图","remind":"稍后提醒我","snooze":"暂时隐藏","similar":"搜索类似视频","search":"搜索此频道","folder":"将频道添加到文件夹","Player":"播放器","Feed":"动态","Folders":"文件夹","Time":"时长","Menu":"菜单","on":"总开关","hide":"隐藏","bookmarks":"时间戳书签","pauseTimer":"暂停定时器","cinema":"影院模式","frames":"逐帧控制","oled":"OLED 模式","stats":"记录观看时长","shorts":"Shorts","watched":"已观看的视频","threshold":"观看进度","live":"直播","upcoming":"即将首播","preview":"停用视频预览","refresh":"首页刷新按钮","minimum":"最低观看次数","black":"关键词黑名单","spoilers":"防剧透","cancel":"取消","start":"开始","delete":"删除","all":"所有订阅","today":"今天","top":"热门频道","clear":"清除观看统计","added":"新增按钮","newfolder":"新建文件夹","off":"总开关已关闭。选择功能后在下方开启。","liveBadge":"直播中","upcomingBadge":"即将首播","viewWord":"次观看","help":{"bookmarks":"保存画面并跳转到该时间","pauseTimer":"定时暂停当前视频","cinema":"调暗播放器周围","frames":"暂停后逐帧移动","oled":"纯黑背景","stats":"仅在本机统计播放时间","shorts":"隐藏信息流和侧栏中的短视频","watched":"按观看进度过滤","live":"隐藏正在直播的视频","upcoming":"隐藏定时首播","preview":"悬停时不自动播放","refresh":"在首页添加刷新按钮","minEnabled":"保留没有观看次数的视频","blackEnabled":"隐藏标题匹配的视频","spoilerEnabled":"点击模糊的视频即可显示","copy":"移除跟踪参数","thumb":"打开可用的高清图片","saveThumb":"保存为 JPEG","remind":"点击通知打开视频","snooze":"到期后重新显示","similar":"使用标题搜索","search":"仅搜索此创作者","folder":"按文件夹筛选订阅","on":"关闭后保留设置并停止统计","comma":"以逗号分隔","empty":"无项目","reveal":"点击显示"}},"zh-TW":{"queue":"加入待播清單","later":"儲存至稍後觀看","playlist":"儲存至播放清單","download":"下載","share":"分享","interest":"不感興趣","recommend":"不要推薦這個頻道","report":"檢舉","clip":"剪輯片段","thanks":"超級感謝","save":"儲存","removeLater":"從稍後觀看移除","copy":"複製乾淨連結","thumb":"查看縮圖","saveThumb":"下載縮圖","remind":"稍後提醒我","snooze":"暫時隱藏","similar":"搜尋類似影片","search":"搜尋這個頻道","folder":"將頻道加入資料夾","Player":"播放器","Feed":"動態","Folders":"資料夾","Time":"時間","Menu":"選單","on":"總開關","hide":"隱藏","bookmarks":"時間戳記書籤","pauseTimer":"暫停計時器","cinema":"劇院模式","frames":"逐格控制","oled":"OLED 模式","stats":"記錄觀看時間","shorts":"Shorts","watched":"看過的影片","threshold":"觀看進度","live":"直播","upcoming":"即將首播","preview":"停用影片預覽","refresh":"首頁重新整理按鈕","minimum":"最低觀看次數","black":"關鍵字黑名單","spoilers":"防劇透","cancel":"取消","start":"開始","delete":"刪除","all":"所有訂閱","today":"今天","top":"常看頻道","clear":"清除觀看統計","added":"新增按鈕","newfolder":"新增資料夾","off":"總開關已關閉。選好功能後請在下方開啟。","liveBadge":"直播中","upcomingBadge":"即將首播","viewWord":"次觀看","help":{"bookmarks":"儲存畫面並跳回該時間","pauseTimer":"定時暫停目前影片","cinema":"調暗播放器周圍","frames":"暫停後逐格移動","oled":"純黑背景","stats":"僅在本機統計播放時間","shorts":"隱藏動態和側欄中的短片","watched":"依觀看進度篩選","live":"隱藏直播中的影片","upcoming":"隱藏預定首播","preview":"游標移入時不自動播放","refresh":"在首頁新增重新整理按鈕","minEnabled":"保留沒有觀看次數的影片","blackEnabled":"隱藏標題相符的影片","spoilerEnabled":"按一下模糊影片即可顯示","copy":"移除追蹤參數","thumb":"開啟可用的高畫質圖片","saveThumb":"儲存為 JPEG","remind":"點選通知開啟影片","snooze":"到期後重新顯示","similar":"以標題搜尋","search":"僅搜尋此創作者","folder":"依資料夾篩選訂閱","on":"關閉後保留設定並停止統計","comma":"以逗號分隔","empty":"沒有項目","reveal":"點選顯示"}},"ja":{"queue":"キューに追加","later":"後で見るに保存","playlist":"再生リストに保存","download":"オフライン","share":"共有","interest":"興味なし","recommend":"チャンネルをおすすめに表示しない","report":"報告","clip":"クリップ","thanks":"Thanks","save":"保存","removeLater":"後で見るから削除","copy":"リンクのみコピー","thumb":"サムネイルを表示","saveThumb":"サムネイルを保存","remind":"後で通知","snooze":"一時的に非表示","similar":"類似動画を検索","search":"チャンネル内を検索","folder":"チャンネルをフォルダに追加","Player":"再生","Feed":"フィード","Folders":"フォルダ","Time":"時間","Menu":"メニュー","on":"全体スイッチ","hide":"非表示","bookmarks":"時間指定ブックマーク","pauseTimer":"一時停止タイマー","cinema":"シネマモード","frames":"コマ送り","oled":"OLED モード","stats":"視聴時間を記録","shorts":"ショート","watched":"視聴済み動画","threshold":"視聴済みの基準","live":"ライブ配信","upcoming":"プレミア公開予定","preview":"動画プレビューを無効化","refresh":"ホームの更新ボタン","minimum":"最低再生回数","black":"除外キーワード","spoilers":"ネタバレ防止","cancel":"キャンセル","start":"開始","delete":"削除","all":"すべての登録チャンネル","today":"今日","top":"よく見るチャンネル","clear":"視聴統計を消去","added":"追加ボタン","newfolder":"新規フォルダ","off":"機能を選んでから下の全体スイッチをオンにしてください。","liveBadge":"ライブ配信中","upcomingBadge":"プレミア公開予定","viewWord":"回視聴","help":{"bookmarks":"画像と再生位置を保存","pauseTimer":"指定時間後に動画を停止","cinema":"動画の周囲を暗くする","frames":"一時停止してコマ移動","oled":"背景を真っ黒にする","stats":"再生時間を端末内に記録","shorts":"フィードとサイドバーから除外","watched":"視聴率で絞り込む","live":"配信中の動画を隠す","upcoming":"公開前の動画を隠す","preview":"カーソルを置いても再生しない","refresh":"更新ボタンを追加","minEnabled":"回数不明の動画は表示","blackEnabled":"タイトルが一致する動画を隠す","spoilerEnabled":"ぼかしをクリックして表示","copy":"追跡情報を削除","thumb":"高画質の画像を開く","saveThumb":"JPEG で保存","remind":"通知をクリックして開く","snooze":"期間終了後に再表示","similar":"タイトルで検索","search":"この投稿者のみ検索","folder":"登録チャンネルを分類","on":"オフで記録を停止。設定は保持","comma":"カンマ区切り","empty":"項目なし","reveal":"クリックして表示"}},"ko":{"queue":"현재 재생목록에 추가","later":"나중에 볼 동영상에 저장","playlist":"재생목록에 저장","download":"오프라인 저장","share":"공유","interest":"관심 없음","recommend":"채널 추천 안함","report":"신고","clip":"클립","thanks":"Thanks","save":"저장","removeLater":"나중에 볼 동영상에서 삭제","copy":"기본 링크 복사","thumb":"썸네일 보기","saveThumb":"썸네일 다운로드","remind":"나중에 알림","snooze":"일시적으로 숨기기","similar":"비슷한 동영상 검색","search":"채널 내 검색","folder":"폴더에 채널 추가","Player":"재생","Feed":"피드","Folders":"폴더","Time":"시간","Menu":"메뉴","on":"전체 전원","hide":"숨기기","bookmarks":"시간 북마크","pauseTimer":"일시정지 타이머","cinema":"영화관 모드","frames":"프레임 이동","oled":"OLED 모드","stats":"시청 시간 기록","shorts":"Shorts","watched":"시청한 동영상","threshold":"시청 기준","live":"실시간 스트림","upcoming":"공개 예정","preview":"동영상 미리보기 끄기","refresh":"홈 새로고침 버튼","minimum":"최소 조회수","black":"차단 키워드","spoilers":"스포일러 방지","cancel":"취소","start":"시작","delete":"삭제","all":"모든 구독","today":"오늘","top":"자주 보는 채널","clear":"시청 통계 삭제","added":"추가 버튼","newfolder":"새 폴더","off":"기능을 선택한 후 아래에서 전체 전원을 켜세요.","liveBadge":"실시간","upcomingBadge":"공개 예정","viewWord":"회","help":{"bookmarks":"화면과 재생 위치 저장","pauseTimer":"지정 시간 후 영상 정지","cinema":"영상 주변 어둡게","frames":"멈춘 뒤 한 프레임씩 이동","oled":"검은색 배경","stats":"이 기기에만 재생 시간 기록","shorts":"피드와 사이드바에서 숨김","watched":"시청 비율로 필터링","live":"방송 중인 영상 숨김","upcoming":"공개 전 영상 숨김","preview":"마우스를 올려도 재생 안 함","refresh":"홈에 새로고침 버튼 추가","minEnabled":"조회수가 없으면 표시","blackEnabled":"제목이 일치하는 영상 숨김","spoilerEnabled":"흐린 카드를 클릭해 표시","copy":"추적 정보 제거","thumb":"고화질 이미지 열기","saveThumb":"JPEG로 저장","remind":"알림을 눌러 열기","snooze":"기간이 지나면 다시 표시","similar":"제목으로 검색","search":"이 채널만 검색","folder":"구독 채널을 폴더로 분류","on":"끄면 기록 중지 및 설정 유지","comma":"쉼표로 구분","empty":"항목 없음","reveal":"클릭하여 표시"}},"es-419":{"queue":"Agregar a la fila","later":"Guardar en Ver más tarde","playlist":"Guardar en una playlist","download":"Descargar","share":"Compartir","interest":"No me interesa","recommend":"No recomendar el canal","report":"Denunciar","clip":"Clip","thanks":"Gracias","save":"Guardar","removeLater":"Quitar de Ver más tarde","copy":"Copiar enlace limpio","thumb":"Ver miniatura","saveThumb":"Descargar miniatura","remind":"Recordarme más tarde","snooze":"Ocultar temporalmente","similar":"Buscar videos similares","search":"Buscar en este canal","folder":"Agregar canal a carpeta","Player":"Reproductor","Feed":"Inicio","Folders":"Carpetas","Time":"Tiempo","Menu":"Menú","on":"Activación general","hide":"Ocultar","bookmarks":"Marcadores de tiempo","pauseTimer":"Temporizador de pausa","cinema":"Modo cine","frames":"Control por cuadro","oled":"Modo OLED","stats":"Registrar tiempo de reproducción","shorts":"Shorts","watched":"Videos vistos","threshold":"Porcentaje visto","live":"En vivo","upcoming":"Próximos estrenos","preview":"Desactivar vistas previas","refresh":"Botón para actualizar el inicio","minimum":"Vistas mínimas","black":"Palabras bloqueadas","spoilers":"Protección contra spoilers","cancel":"Cancelar","start":"Iniciar","delete":"Eliminar","all":"Todas las suscripciones","today":"Hoy","top":"Canales más vistos","clear":"Borrar estadísticas","added":"Botones adicionales","newfolder":"Nueva carpeta","off":"Elige las funciones y activa el interruptor de abajo.","liveBadge":"EN VIVO","upcomingBadge":"Próximo estreno","viewWord":"vistas","help":{"bookmarks":"Guarda la imagen y la posición","pauseTimer":"Pausa el video tras el tiempo elegido","cinema":"Oscurece el entorno","frames":"Avanza o retrocede un cuadro en pausa","oled":"Fondo negro puro","stats":"Registra la reproducción en este dispositivo","shorts":"Quita los Shorts del inicio y la barra lateral","watched":"Filtra por porcentaje visto","live":"Oculta emisiones activas","upcoming":"Oculta estrenos programados","preview":"Evita la reproducción al pasar el cursor","refresh":"Agrega un botón en el inicio","minEnabled":"Mantiene videos sin conteo","blackEnabled":"Oculta títulos coincidentes","spoilerEnabled":"Haz clic para revelar el contenido borroso","copy":"Elimina parámetros de seguimiento","thumb":"Abre la imagen de mayor calidad disponible","saveThumb":"Guarda un JPEG","remind":"Abre el video desde una notificación","snooze":"Vuelve a aparecer al vencer el plazo","similar":"Usa el título para buscar","search":"Limita la búsqueda al creador","folder":"Filtra las suscripciones por carpeta","on":"Al apagar se detiene el registro y se conservan los ajustes","comma":"Separa con comas","empty":"Sin elementos","reveal":"Haz clic para mostrar"}},"pt-BR":{"queue":"Adicionar à fila","later":"Salvar em Assistir mais tarde","playlist":"Salvar na playlist","download":"Download","share":"Compartilhar","interest":"Não tenho interesse","recommend":"Não recomendar o canal","report":"Denunciar","clip":"Clipe","thanks":"Valeu","save":"Salvar","removeLater":"Remover de Assistir mais tarde","copy":"Copiar link limpo","thumb":"Ver miniatura","saveThumb":"Baixar miniatura","remind":"Lembrar mais tarde","snooze":"Ocultar temporariamente","similar":"Buscar vídeos parecidos","search":"Pesquisar neste canal","folder":"Adicionar canal à pasta","Player":"Player","Feed":"Feed","Folders":"Pastas","Time":"Tempo","Menu":"Menu","on":"Ativação geral","hide":"Ocultar","bookmarks":"Marcadores de tempo","pauseTimer":"Temporizador de pausa","cinema":"Modo cinema","frames":"Controle por quadro","oled":"Modo OLED","stats":"Registrar tempo assistido","shorts":"Shorts","watched":"Vídeos assistidos","threshold":"Porcentagem assistida","live":"Transmissões ao vivo","upcoming":"Próximas estreias","preview":"Desativar prévias de vídeo","refresh":"Atualizar página inicial","minimum":"Mínimo de visualizações","black":"Palavras bloqueadas","spoilers":"Proteção contra spoilers","cancel":"Cancelar","start":"Iniciar","delete":"Excluir","all":"Todas as inscrições","today":"Hoje","top":"Canais mais vistos","clear":"Limpar estatísticas","added":"Botões extras","newfolder":"Nova pasta","off":"Escolha as funções e ative o interruptor abaixo.","liveBadge":"AO VIVO","upcomingBadge":"Estreia em","viewWord":"visualizações","help":{"bookmarks":"Salva a imagem e a posição","pauseTimer":"Pausa após o tempo escolhido","cinema":"Escurece os arredores","frames":"Avança ou recua um quadro em pausa","oled":"Fundo preto puro","stats":"Registra a reprodução neste dispositivo","shorts":"Remove Shorts do início e da barra lateral","watched":"Filtra pela porcentagem assistida","live":"Oculta transmissões em andamento","upcoming":"Oculta estreias agendadas","preview":"Impede a reprodução ao passar o mouse","refresh":"Adiciona um botão na página inicial","minEnabled":"Mantém vídeos sem contagem","blackEnabled":"Oculta títulos correspondentes","spoilerEnabled":"Clique para revelar o conteúdo desfocado","copy":"Remove parâmetros de rastreamento","thumb":"Abre a melhor imagem disponível","saveThumb":"Salva em JPEG","remind":"Abra o vídeo pela notificação","snooze":"Volta a aparecer ao fim do prazo","similar":"Usa o título na busca","search":"Busca apenas neste canal","folder":"Filtra inscrições por pasta","on":"Desativar interrompe o registro e mantém os ajustes","comma":"Separe por vírgulas","empty":"Sem itens","reveal":"Clique para revelar"}},"ru":{"queue":"Добавить в очередь","later":"Сохранить в плейлист «Смотреть позже»","playlist":"Сохранить в плейлист","download":"Скачать","share":"Поделиться","interest":"Не интересует","recommend":"Не рекомендовать видео с этого канала","report":"Пожаловаться","clip":"Создать клип","thanks":"Спасибо","save":"Сохранить","removeLater":"Удалить из плейлиста «Смотреть позже»","copy":"Копировать чистую ссылку","thumb":"Открыть обложку","saveThumb":"Скачать обложку","remind":"Напомнить позже","snooze":"Временно скрыть","similar":"Найти похожие видео","search":"Поиск по каналу","folder":"Добавить канал в папку","Player":"Плеер","Feed":"Лента","Folders":"Папки","Time":"Время","Menu":"Меню","on":"Главный переключатель","hide":"Скрыть","bookmarks":"Закладки по времени","pauseTimer":"Таймер паузы","cinema":"Режим кино","frames":"По кадрам","oled":"Режим OLED","stats":"Считать время просмотра","shorts":"Shorts","watched":"Просмотренные видео","threshold":"Порог просмотра","live":"Трансляции","upcoming":"Предстоящие премьеры","preview":"Отключить предпросмотр","refresh":"Кнопка обновления главной","minimum":"Минимум просмотров","black":"Стоп-слова","spoilers":"Защита от спойлеров","cancel":"Отмена","start":"Начать","delete":"Удалить","all":"Все подписки","today":"Сегодня","top":"Популярные каналы","clear":"Очистить статистику","added":"Дополнительные кнопки","newfolder":"Новая папка","off":"Выберите функции и включите переключатель внизу.","liveBadge":"В ЭФИРЕ","upcomingBadge":"Премьера состоится","viewWord":"просмотр","help":{"bookmarks":"Сохраняет кадр и позицию","pauseTimer":"Ставит видео на паузу через заданное время","cinema":"Затемняет всё вокруг видео","frames":"Шаг на один кадр на паузе","oled":"Чёрный фон","stats":"Записывает время на этом устройстве","shorts":"Убирает Shorts из ленты и боковой панели","watched":"Фильтр по проценту просмотра","live":"Скрывает текущие эфиры","upcoming":"Скрывает запланированные показы","preview":"Отключает запуск при наведении","refresh":"Добавляет кнопку на главную","minEnabled":"Оставляет видео без счётчика","blackEnabled":"Скрывает совпадения в названиях","spoilerEnabled":"Нажмите, чтобы убрать размытие","copy":"Удаляет параметры отслеживания","thumb":"Открывает лучшее доступное изображение","saveThumb":"Сохраняет JPEG","remind":"Нажмите на уведомление для просмотра","snooze":"Вернётся после заданного срока","similar":"Поиск по названию","search":"Поиск только у этого автора","folder":"Фильтр подписок по папкам","on":"При выключении учёт останавливается, настройки сохраняются","comma":"Разделяйте запятыми","empty":"Нет элементов","reveal":"Нажмите, чтобы показать"}},"de":{"queue":"In die Warteschlange","later":"Für später ansehen speichern","playlist":"In Playlist speichern","download":"Herunterladen","share":"Teilen","interest":"Kein Interesse","recommend":"Keine Videos von diesem Kanal empfehlen","report":"Melden","clip":"Clip","thanks":"Thanks","save":"Speichern","removeLater":"Aus Später ansehen entfernen","copy":"Sauberen Link kopieren","thumb":"Vorschaubild öffnen","saveThumb":"Vorschaubild speichern","remind":"Später erinnern","snooze":"Vorübergehend ausblenden","similar":"Ähnliche Videos suchen","search":"Kanal durchsuchen","folder":"Kanal zu Ordner hinzufügen","Player":"Player","Feed":"Feed","Folders":"Ordner","Time":"Zeit","Menu":"Menü","on":"Hauptschalter","hide":"Ausblenden","bookmarks":"Zeitmarken","pauseTimer":"Pausentimer","cinema":"Kinomodus","frames":"Einzelbilder","oled":"OLED-Modus","stats":"Wiedergabezeit erfassen","shorts":"Shorts","watched":"Angesehene Videos","threshold":"Wiedergabeschwelle","live":"Livestreams","upcoming":"Anstehende Premieren","preview":"Videovorschau deaktivieren","refresh":"Startseite aktualisieren","minimum":"Mindestaufrufe","black":"Gesperrte Begriffe","spoilers":"Spoilerschutz","cancel":"Abbrechen","start":"Starten","delete":"Löschen","all":"Alle Abos","today":"Heute","top":"Top-Kanäle","clear":"Statistik löschen","added":"Zusätzliche Schaltflächen","newfolder":"Neuer Ordner","off":"Funktionen auswählen und unten den Hauptschalter einschalten.","liveBadge":"LIVE","upcomingBadge":"Premiere am","viewWord":"Aufrufe","help":{"bookmarks":"Bild und Wiedergabeposition speichern","pauseTimer":"Nach gewählter Zeit pausieren","cinema":"Umgebung des Videos abdunkeln","frames":"In Pause ein Bild vor oder zurück","oled":"Rein schwarzer Hintergrund","stats":"Wiedergabe lokal erfassen","shorts":"Shorts aus Feed und Seitenleiste entfernen","watched":"Nach gesehenem Anteil filtern","live":"Laufende Übertragungen ausblenden","upcoming":"Geplante Premieren ausblenden","preview":"Kein Abspielen beim Zeigen mit der Maus","refresh":"Schaltfläche auf der Startseite hinzufügen","minEnabled":"Videos ohne Zähler bleiben sichtbar","blackEnabled":"Passende Titel ausblenden","spoilerEnabled":"Unschärfe per Klick entfernen","copy":"Trackingparameter entfernen","thumb":"Bestes verfügbares Bild öffnen","saveThumb":"Als JPEG speichern","remind":"Video über Benachrichtigung öffnen","snooze":"Nach Ablauf wieder anzeigen","similar":"Mit dem Titel suchen","search":"Nur in diesem Kanal suchen","folder":"Abos nach Ordner filtern","on":"Ausschalten stoppt die Erfassung und behält Einstellungen","comma":"Mit Kommas trennen","empty":"Keine Einträge","reveal":"Zum Anzeigen klicken"}},"fr":{"queue":"Ajouter à la file d'attente","later":"Enregistrer dans À regarder plus tard","playlist":"Enregistrer dans une playlist","download":"Télécharger","share":"Partager","interest":"Pas intéressé","recommend":"Ne pas recommander la chaîne","report":"Signaler","clip":"Extrait","thanks":"Merci","save":"Enregistrer","removeLater":"Supprimer de À regarder plus tard","copy":"Copier le lien épuré","thumb":"Voir la miniature","saveThumb":"Télécharger la miniature","remind":"Me le rappeler","snooze":"Masquer temporairement","similar":"Rechercher des vidéos similaires","search":"Rechercher sur cette chaîne","folder":"Ajouter la chaîne à un dossier","Player":"Lecteur","Feed":"Flux","Folders":"Dossiers","Time":"Temps","Menu":"Menu","on":"Interrupteur général","hide":"Masquer","bookmarks":"Favoris horodatés","pauseTimer":"Minuteur de pause","cinema":"Mode cinéma","frames":"Image par image","oled":"Mode OLED","stats":"Suivre le temps de visionnage","shorts":"Shorts","watched":"Vidéos déjà vues","threshold":"Seuil de visionnage","live":"Diffusions en direct","upcoming":"Premières à venir","preview":"Désactiver les aperçus vidéo","refresh":"Actualiser l’accueil","minimum":"Nombre minimal de vues","black":"Mots bloqués","spoilers":"Protection anti-spoilers","cancel":"Annuler","start":"Démarrer","delete":"Supprimer","all":"Tous les abonnements","today":"Aujourd’hui","top":"Chaînes les plus vues","clear":"Effacer les statistiques","added":"Boutons ajoutés","newfolder":"Nouveau dossier","off":"Choisissez vos fonctions puis activez l’interrupteur en bas.","liveBadge":"EN DIRECT","upcomingBadge":"Première prévue","viewWord":"vues","help":{"bookmarks":"Garde l’image et la position de lecture","pauseTimer":"Met en pause après le délai choisi","cinema":"Assombrit le pourtour de la vidéo","frames":"Avance ou recule d’une image en pause","oled":"Fond noir absolu","stats":"Mesure la lecture sur cet appareil","shorts":"Retire les Shorts du flux et du volet latéral","watched":"Filtre selon le pourcentage vu","live":"Masque les directs en cours","upcoming":"Masque les premières programmées","preview":"Empêche la lecture au survol","refresh":"Ajoute un bouton sur la page d’accueil","minEnabled":"Garde les vidéos sans compteur","blackEnabled":"Masque les titres correspondants","spoilerEnabled":"Cliquez pour retirer le flou","copy":"Retire les paramètres de suivi","thumb":"Ouvre la meilleure image disponible","saveThumb":"Enregistre en JPEG","remind":"Ouvrez la vidéo depuis la notification","snooze":"Réapparaît après le délai choisi","similar":"Recherche à partir du titre","search":"Limite la recherche à cette chaîne","folder":"Filtre les abonnements par dossier","on":"Désactiver arrête le suivi et conserve les réglages","comma":"Séparez par des virgules","empty":"Aucun élément","reveal":"Cliquer pour afficher"}},"it":{"queue":"Aggiungi alla coda","later":"Salva in Guarda più tardi","playlist":"Salva nella playlist","download":"Scarica","share":"Condividi","interest":"Non mi interessa","recommend":"Non consigliare il canale","report":"Segnala","clip":"Clip","thanks":"Grazie","save":"Salva","removeLater":"Rimuovi da Guarda più tardi","copy":"Copia link pulito","thumb":"Vedi miniatura","saveThumb":"Scarica miniatura","remind":"Ricordamelo","snooze":"Nascondi temporaneamente","similar":"Cerca video simili","search":"Cerca nel canale","folder":"Aggiungi canale alla cartella","Player":"Lettore","Feed":"Feed","Folders":"Cartelle","Time":"Tempo","Menu":"Menu","on":"Interruttore generale","hide":"Nascondi","bookmarks":"Segnalibri temporali","pauseTimer":"Timer di pausa","cinema":"Modalità cinema","frames":"Fotogrammi","oled":"Modalità OLED","stats":"Registra tempo di visione","shorts":"Shorts","watched":"Video già visti","threshold":"Soglia di visione","live":"Dirette","upcoming":"Première in arrivo","preview":"Disattiva anteprime video","refresh":"Aggiorna pagina iniziale","minimum":"Visualizzazioni minime","black":"Parole bloccate","spoilers":"Protezione spoiler","cancel":"Annulla","start":"Avvia","delete":"Elimina","all":"Tutte le iscrizioni","today":"Oggi","top":"Canali più visti","clear":"Cancella statistiche","added":"Pulsanti aggiunti","newfolder":"Nuova cartella","off":"Scegli le funzioni e attiva l’interruttore in basso.","liveBadge":"IN DIRETTA","upcomingBadge":"Première il","viewWord":"visualizzazioni","help":{"bookmarks":"Salva immagine e posizione","pauseTimer":"Pausa dopo il tempo scelto","cinema":"Oscura lo spazio intorno al video","frames":"Avanza o torna indietro di un fotogramma in pausa","oled":"Sfondo nero puro","stats":"Registra la riproduzione sul dispositivo","shorts":"Rimuove Shorts dal feed e dalla barra laterale","watched":"Filtra per percentuale vista","live":"Nasconde le dirette in corso","upcoming":"Nasconde le première programmate","preview":"Evita la riproduzione al passaggio del mouse","refresh":"Aggiunge un pulsante alla home","minEnabled":"Mantiene i video senza conteggio","blackEnabled":"Nasconde i titoli corrispondenti","spoilerEnabled":"Fai clic per rimuovere la sfocatura","copy":"Rimuove i parametri di tracciamento","thumb":"Apre la migliore immagine disponibile","saveThumb":"Salva come JPEG","remind":"Apri il video dalla notifica","snooze":"Riappare alla scadenza","similar":"Cerca usando il titolo","search":"Limita la ricerca a questo canale","folder":"Filtra le iscrizioni per cartella","on":"Disattivando si ferma il conteggio e si mantengono le impostazioni","comma":"Separa con virgole","empty":"Nessun elemento","reveal":"Fai clic per mostrare"}},"pl":{"queue":"Dodaj do kolejki","later":"Zapisz na liście Do obejrzenia","playlist":"Zapisz na playliście","download":"Pobierz","share":"Udostępnij","interest":"Nie interesuje mnie to","recommend":"Nie polecaj kanału","report":"Zgłoś","clip":"Klip","thanks":"Podziękowania","save":"Zapisz","removeLater":"Usuń z listy Do obejrzenia","copy":"Kopiuj czysty link","thumb":"Pokaż miniaturę","saveThumb":"Pobierz miniaturę","remind":"Przypomnij później","snooze":"Ukryj tymczasowo","similar":"Znajdź podobne filmy","search":"Szukaj na kanale","folder":"Dodaj kanał do folderu","Player":"Odtwarzacz","Feed":"Filmy","Folders":"Foldery","Time":"Czas","Menu":"Menu","on":"Główny przełącznik","hide":"Ukryj","bookmarks":"Zakładki czasowe","pauseTimer":"Minutnik pauzy","cinema":"Tryb kinowy","frames":"Klatka po klatce","oled":"Tryb OLED","stats":"Mierz czas oglądania","shorts":"Shorts","watched":"Obejrzane filmy","threshold":"Próg obejrzenia","live":"Transmisje na żywo","upcoming":"Nadchodzące premiery","preview":"Wyłącz podgląd filmów","refresh":"Odśwież stronę główną","minimum":"Minimum wyświetleń","black":"Blokowane słowa","spoilers":"Ochrona przed spoilerami","cancel":"Anuluj","start":"Uruchom","delete":"Usuń","all":"Wszystkie subskrypcje","today":"Dzisiaj","top":"Najczęstsze kanały","clear":"Wyczyść statystyki","added":"Dodatkowe przyciski","newfolder":"Nowy folder","off":"Wybierz funkcje i włącz przełącznik na dole.","liveBadge":"NA ŻYWO","upcomingBadge":"Premiera","viewWord":"wyświetle","help":{"bookmarks":"Zapisuje obraz i pozycję","pauseTimer":"Pauza po wybranym czasie","cinema":"Przyciemnia otoczenie filmu","frames":"Przesuwa o klatkę na pauzie","oled":"Czysta czerń tła","stats":"Zapisuje czas na tym urządzeniu","shorts":"Usuwa Shorts z listy i paska bocznego","watched":"Filtruje według procentu obejrzenia","live":"Ukrywa trwające transmisje","upcoming":"Ukrywa zaplanowane premiery","preview":"Wyłącza odtwarzanie po najechaniu","refresh":"Dodaje przycisk na stronie głównej","minEnabled":"Zostawia filmy bez licznika","blackEnabled":"Ukrywa pasujące tytuły","spoilerEnabled":"Kliknij, aby usunąć rozmycie","copy":"Usuwa parametry śledzenia","thumb":"Otwiera najlepszy dostępny obraz","saveThumb":"Zapisuje jako JPEG","remind":"Otwórz film z powiadomienia","snooze":"Pojawi się po upływie czasu","similar":"Szuka według tytułu","search":"Szuka tylko na tym kanale","folder":"Filtruje subskrypcje według folderu","on":"Wyłączenie zatrzymuje pomiar i zachowuje ustawienia","comma":"Oddziel przecinkami","empty":"Brak elementów","reveal":"Kliknij, aby pokazać"}},"tr":{"queue":"Sıraya ekle","later":"Daha sonra izle'ye kaydet","playlist":"Oynatma listesine kaydet","download":"İndir","share":"Paylaş","interest":"İlgilenmiyorum","recommend":"Kanalı önerme","report":"Bildir","clip":"Klip","thanks":"Teşekkürler","save":"Kaydet","removeLater":"Daha sonra izle'den kaldır","copy":"Temiz bağlantıyı kopyala","thumb":"Küçük resmi aç","saveThumb":"Küçük resmi indir","remind":"Daha sonra hatırlat","snooze":"Geçici olarak gizle","similar":"Benzer videoları ara","search":"Bu kanalda ara","folder":"Kanalı klasöre ekle","Player":"Oynatıcı","Feed":"Akış","Folders":"Klasörler","Time":"Süre","Menu":"Menü","on":"Ana anahtar","hide":"Gizle","bookmarks":"Zaman işaretleri","pauseTimer":"Duraklatma sayacı","cinema":"Sinema modu","frames":"Kare kontrolleri","oled":"OLED modu","stats":"İzleme süresini kaydet","shorts":"Shorts","watched":"İzlenen videolar","threshold":"İzleme eşiği","live":"Canlı yayınlar","upcoming":"Yaklaşan ilk gösterimler","preview":"Video önizlemelerini kapat","refresh":"Ana sayfayı yenile","minimum":"Minimum görüntüleme","black":"Engellenen kelimeler","spoilers":"Spoiler koruması","cancel":"İptal","start":"Başlat","delete":"Sil","all":"Tüm abonelikler","today":"Bugün","top":"En çok izlenen kanallar","clear":"İstatistikleri temizle","added":"Ek düğmeler","newfolder":"Yeni klasör","off":"Özellikleri seçip aşağıdaki anahtarı açın.","liveBadge":"CANLI","upcomingBadge":"İlk gösterim","viewWord":"görüntüleme","help":{"bookmarks":"Kareyi ve konumu kaydeder","pauseTimer":"Seçilen süreden sonra duraklatır","cinema":"Videonun çevresini karartır","frames":"Duraklatıp bir kare ilerler veya geri gider","oled":"Tam siyah arka plan","stats":"Bu cihazda süreyi ölçer","shorts":"Shorts içeriklerini akıştan ve kenar çubuğundan kaldırır","watched":"İzlenen yüzdeye göre filtreler","live":"Süren yayınları gizler","upcoming":"Planlanan gösterimleri gizler","preview":"Fareyle üzerine gelince oynatmaz","refresh":"Ana sayfaya düğme ekler","minEnabled":"Sayısı bilinmeyen videolar kalır","blackEnabled":"Eşleşen başlıkları gizler","spoilerEnabled":"Bulanıklığı kaldırmak için tıklayın","copy":"Takip parametrelerini kaldırır","thumb":"En iyi görseli açar","saveThumb":"JPEG olarak kaydeder","remind":"Bildirimden videoyu açın","snooze":"Süre dolunca yeniden gösterir","similar":"Başlığa göre arar","search":"Yalnızca bu kanalda arar","folder":"Abonelikleri klasöre göre süzer","on":"Kapatınca izleme durur, ayarlar korunur","comma":"Virgülle ayırın","empty":"Öğe yok","reveal":"Göstermek için tıklayın"}},"uk":{"queue":"Додати в чергу","later":"Зберегти в списку Переглянути пізніше","playlist":"Зберегти в списку відтворення","download":"Завантажити","share":"Поділитися","interest":"Не цікавить","recommend":"Не рекомендувати канал","report":"Поскаржитися","clip":"Кліп","thanks":"Подяка","save":"Зберегти","removeLater":"Видалити зі списку Переглянути пізніше","copy":"Копіювати чисте посилання","thumb":"Показати обкладинку","saveThumb":"Завантажити обкладинку","remind":"Нагадати пізніше","snooze":"Тимчасово сховати","similar":"Знайти схожі відео","search":"Шукати на каналі","folder":"Додати канал до папки","Player":"Плеєр","Feed":"Стрічка","Folders":"Папки","Time":"Час","Menu":"Меню","on":"Головний перемикач","hide":"Сховати","bookmarks":"Часові закладки","pauseTimer":"Таймер паузи","cinema":"Режим кіно","frames":"По кадрах","oled":"Режим OLED","stats":"Облік часу перегляду","shorts":"Shorts","watched":"Переглянуті відео","threshold":"Поріг перегляду","live":"Прямі трансляції","upcoming":"Майбутні прем’єри","preview":"Вимкнути попередній перегляд","refresh":"Оновити головну","minimum":"Мінімум переглядів","black":"Заблоковані слова","spoilers":"Захист від спойлерів","cancel":"Скасувати","start":"Почати","delete":"Видалити","all":"Усі підписки","today":"Сьогодні","top":"Популярні канали","clear":"Очистити статистику","added":"Додані кнопки","newfolder":"Нова папка","off":"Виберіть функції та ввімкніть перемикач унизу.","liveBadge":"НАЖИВО","upcomingBadge":"Прем'єра","viewWord":"перегляд","help":{"bookmarks":"Зберігає кадр і позицію","pauseTimer":"Зупиняє відео через заданий час","cinema":"Затемнює простір довкола","frames":"Крок на один кадр на паузі","oled":"Чорне тло","stats":"Облік на цьому пристрої","shorts":"Прибирає Shorts зі стрічки й бічної панелі","watched":"Фільтр за відсотком перегляду","live":"Ховає поточні ефіри","upcoming":"Ховає заплановані прем’єри","preview":"Не запускати при наведенні","refresh":"Додає кнопку на головну","minEnabled":"Залишає відео без лічильника","blackEnabled":"Ховає збіги в назвах","spoilerEnabled":"Натисніть, щоб прибрати розмиття","copy":"Видаляє параметри відстеження","thumb":"Відкриває найкраще зображення","saveThumb":"Зберігає JPEG","remind":"Відкрийте відео зі сповіщення","snooze":"З’явиться після закінчення терміну","similar":"Пошук за назвою","search":"Лише на цьому каналі","folder":"Фільтр підписок за папкою","on":"Вимкнення зупиняє облік і зберігає налаштування","comma":"Розділіть комами","empty":"Немає елементів","reveal":"Натисніть для перегляду"}},"th":{"queue":"เพิ่มลงในคิว","later":"บันทึกไปยังดูภายหลัง","playlist":"บันทึกลงในเพลย์ลิสต์","download":"ดาวน์โหลด","share":"แชร์","interest":"ไม่สนใจ","recommend":"ไม่แนะนำช่องนี้","report":"รายงาน","clip":"คลิป","thanks":"ขอบคุณ","save":"บันทึก","removeLater":"นำออกจากดูภายหลัง","copy":"คัดลอกลิงก์แบบย่อ","thumb":"ดูภาพขนาดย่อ","saveThumb":"ดาวน์โหลดภาพขนาดย่อ","remind":"เตือนฉันภายหลัง","snooze":"ซ่อนชั่วคราว","similar":"ค้นหาวิดีโอที่คล้ายกัน","search":"ค้นหาในช่องนี้","folder":"เพิ่มช่องลงในโฟลเดอร์","Player":"เครื่องเล่น","Feed":"ฟีด","Folders":"โฟลเดอร์","Time":"เวลา","Menu":"เมนู","on":"สวิตช์หลัก","hide":"ซ่อน","bookmarks":"บุ๊กมาร์กเวลา","pauseTimer":"ตั้งเวลาหยุด","cinema":"โหมดโรงภาพยนตร์","frames":"ทีละเฟรม","oled":"โหมด OLED","stats":"บันทึกเวลารับชม","shorts":"Shorts","watched":"วิดีโอที่ดูแล้ว","threshold":"เกณฑ์การดู","live":"สตรีมสด","upcoming":"วิดีโอเปิดตัวเร็วๆ นี้","preview":"ปิดตัวอย่างวิดีโอ","refresh":"ปุ่มรีเฟรชหน้าแรก","minimum":"ยอดดูขั้นต่ำ","black":"คำที่บล็อก","spoilers":"ป้องกันสปอยล์","cancel":"ยกเลิก","start":"เริ่ม","delete":"ลบ","all":"การติดตามทั้งหมด","today":"วันนี้","top":"ช่องที่ดูบ่อย","clear":"ล้างสถิติ","added":"ปุ่มเพิ่มเติม","newfolder":"โฟลเดอร์ใหม่","off":"เลือกฟีเจอร์แล้วเปิดสวิตช์ด้านล่าง","liveBadge":"สด","upcomingBadge":"เปิดตัวในวันที่","viewWord":"ครั้ง","help":{"bookmarks":"บันทึกภาพและตำแหน่ง","pauseTimer":"หยุดเมื่อครบเวลาที่ตั้งไว้","cinema":"หรี่แสงรอบวิดีโอ","frames":"หยุดแล้วเลื่อนทีละเฟรม","oled":"พื้นหลังสีดำสนิท","stats":"เก็บเวลาในอุปกรณ์นี้","shorts":"นำ Shorts ออกจากฟีดและแถบด้านข้าง","watched":"กรองตามเปอร์เซ็นต์ที่ดู","live":"ซ่อนรายการที่กำลังถ่ายทอดสด","upcoming":"ซ่อนรายการที่กำหนดเวลาไว้","preview":"ไม่เล่นเมื่อวางเมาส์","refresh":"เพิ่มปุ่มในหน้าแรก","minEnabled":"ยังแสดงวิดีโอที่ไม่มียอดดู","blackEnabled":"ซ่อนชื่อที่ตรงกัน","spoilerEnabled":"คลิกเพื่อดูภาพที่เบลอ","copy":"ลบข้อมูลติดตาม","thumb":"เปิดภาพคุณภาพดีที่สุดที่มี","saveThumb":"บันทึกเป็น JPEG","remind":"เปิดวิดีโอจากการแจ้งเตือน","snooze":"แสดงอีกครั้งเมื่อครบเวลา","similar":"ค้นหาด้วยชื่อวิดีโอ","search":"ค้นหาเฉพาะช่องนี้","folder":"กรองการติดตามตามโฟลเดอร์","on":"ปิดเพื่อหยุดเก็บเวลาและคงการตั้งค่า","comma":"คั่นด้วยจุลภาค","empty":"ไม่มีรายการ","reveal":"คลิกเพื่อแสดง"}},"id":{"queue":"Tambahkan ke antrean","later":"Simpan ke Tonton Nanti","playlist":"Simpan ke playlist","download":"Download","share":"Bagikan","interest":"Tidak tertarik","recommend":"Jangan rekomendasikan channel","report":"Laporkan","clip":"Klip","thanks":"Terima kasih","save":"Simpan","removeLater":"Hapus dari Tonton Nanti","copy":"Salin link bersih","thumb":"Lihat thumbnail","saveThumb":"Download thumbnail","remind":"Ingatkan nanti","snooze":"Sembunyikan sementara","similar":"Cari video serupa","search":"Telusuri channel ini","folder":"Tambahkan channel ke folder","Player":"Pemutar","Feed":"Feed","Folders":"Folder","Time":"Waktu","Menu":"Menu","on":"Sakelar utama","hide":"Sembunyikan","bookmarks":"Penanda waktu","pauseTimer":"Timer jeda","cinema":"Mode bioskop","frames":"Kontrol bingkai","oled":"Mode OLED","stats":"Catat waktu tonton","shorts":"Shorts","watched":"Video yang ditonton","threshold":"Batas tontonan","live":"Live streaming","upcoming":"Premiere mendatang","preview":"Nonaktifkan pratinjau video","refresh":"Muat ulang beranda","minimum":"Minimum penayangan","black":"Kata yang diblokir","spoilers":"Perlindungan spoiler","cancel":"Batal","start":"Mulai","delete":"Hapus","all":"Semua subscription","today":"Hari ini","top":"Channel teratas","clear":"Hapus statistik","added":"Tombol tambahan","newfolder":"Folder baru","off":"Pilih fitur dan aktifkan sakelar di bawah.","liveBadge":"LIVE","upcomingBadge":"Premiere pada","viewWord":"ditonton","help":{"bookmarks":"Simpan gambar dan posisi","pauseTimer":"Jeda setelah waktu pilihan","cinema":"Redupkan area sekitar video","frames":"Jeda dan maju atau mundur satu bingkai","oled":"Latar hitam pekat","stats":"Catat waktu di perangkat ini","shorts":"Hapus Shorts dari feed dan panel samping","watched":"Filter menurut persentase ditonton","live":"Sembunyikan siaran langsung","upcoming":"Sembunyikan penayangan terjadwal","preview":"Jangan putar saat kursor diarahkan","refresh":"Tambahkan tombol di beranda","minEnabled":"Video tanpa jumlah tetap terlihat","blackEnabled":"Sembunyikan judul yang cocok","spoilerEnabled":"Klik untuk menghilangkan efek buram","copy":"Hapus parameter pelacakan","thumb":"Buka gambar terbaik yang tersedia","saveThumb":"Simpan sebagai JPEG","remind":"Buka video dari notifikasi","snooze":"Tampilkan kembali setelah waktu berlalu","similar":"Cari berdasarkan judul","search":"Cari hanya di channel ini","folder":"Filter subscription menurut folder","on":"Mematikan akan menghentikan pencatatan dan menyimpan setelan","comma":"Pisahkan dengan koma","empty":"Tidak ada item","reveal":"Klik untuk melihat"}},"vi":{"queue":"Thêm vào danh sách chờ","later":"Lưu vào danh sách Xem sau","playlist":"Lưu vào danh sách phát","download":"Tải xuống","share":"Chia sẻ","interest":"Không quan tâm","recommend":"Không đề xuất kênh này","report":"Báo vi phạm","clip":"Đoạn video","thanks":"Cảm ơn","save":"Lưu","removeLater":"Xóa khỏi danh sách Xem sau","copy":"Sao chép liên kết gọn","thumb":"Xem hình thu nhỏ","saveThumb":"Tải hình thu nhỏ","remind":"Nhắc tôi sau","snooze":"Tạm ẩn","similar":"Tìm video tương tự","search":"Tìm trong kênh này","folder":"Thêm kênh vào thư mục","Player":"Trình phát","Feed":"Bảng tin","Folders":"Thư mục","Time":"Thời gian","Menu":"Menu","on":"Công tắc chính","hide":"Ẩn","bookmarks":"Dấu thời gian","pauseTimer":"Hẹn giờ tạm dừng","cinema":"Chế độ rạp phim","frames":"Từng khung hình","oled":"Chế độ OLED","stats":"Ghi thời gian xem","shorts":"Shorts","watched":"Video đã xem","threshold":"Ngưỡng đã xem","live":"Phát trực tiếp","upcoming":"Sắp công chiếu","preview":"Tắt xem trước video","refresh":"Làm mới trang chủ","minimum":"Lượt xem tối thiểu","black":"Từ khóa bị chặn","spoilers":"Chống tiết lộ nội dung","cancel":"Hủy","start":"Bắt đầu","delete":"Xóa","all":"Tất cả kênh đăng ký","today":"Hôm nay","top":"Kênh xem nhiều","clear":"Xóa thống kê","added":"Nút bổ sung","newfolder":"Thư mục mới","off":"Chọn tính năng rồi bật công tắc bên dưới.","liveBadge":"TRỰC TIẾP","upcomingBadge":"Công chiếu vào","viewWord":"lượt xem","help":{"bookmarks":"Lưu ảnh và vị trí phát","pauseTimer":"Dừng sau thời gian đã chọn","cinema":"Làm tối xung quanh video","frames":"Dừng và di chuyển từng khung hình","oled":"Nền đen tuyệt đối","stats":"Lưu thời gian trên thiết bị này","shorts":"Bỏ Shorts khỏi bảng tin và thanh bên","watched":"Lọc theo tỷ lệ đã xem","live":"Ẩn các buổi phát đang diễn ra","upcoming":"Ẩn lịch công chiếu","preview":"Không phát khi di chuột qua","refresh":"Thêm nút vào trang chủ","minEnabled":"Giữ video chưa có số lượt xem","blackEnabled":"Ẩn tiêu đề phù hợp","spoilerEnabled":"Nhấp để bỏ làm mờ","copy":"Xóa tham số theo dõi","thumb":"Mở ảnh tốt nhất hiện có","saveThumb":"Lưu dạng JPEG","remind":"Mở video từ thông báo","snooze":"Hiện lại khi hết hạn","similar":"Tìm theo tiêu đề","search":"Chỉ tìm trong kênh này","folder":"Lọc kênh đăng ký theo thư mục","on":"Tắt để ngừng theo dõi và giữ cài đặt","comma":"Phân cách bằng dấu phẩy","empty":"Không có mục nào","reveal":"Nhấp để hiện"}},"cs":{"queue":"Přidat do fronty","later":"Uložit do seznamu Přehrát později","playlist":"Uložit do playlistu","download":"Stáhnout","share":"Sdílet","interest":"Nemám zájem","recommend":"Nedoporučovat kanál","report":"Nahlásit","clip":"Klip","thanks":"Díky","save":"Uložit","removeLater":"Odebrat ze seznamu Přehrát později","copy":"Kopírovat čistý odkaz","thumb":"Zobrazit miniaturu","saveThumb":"Stáhnout miniaturu","remind":"Připomenout později","snooze":"Dočasně skrýt","similar":"Najít podobná videa","search":"Hledat v kanálu","folder":"Přidat kanál do složky","Player":"Přehrávač","Feed":"Videa","Folders":"Složky","Time":"Čas","Menu":"Menu","on":"Hlavní vypínač","hide":"Skrýt","bookmarks":"Časové záložky","pauseTimer":"Časovač pauzy","cinema":"Režim kina","frames":"Po snímcích","oled":"Režim OLED","stats":"Měřit dobu sledování","shorts":"Shorts","watched":"Zhlédnutá videa","threshold":"Hranice zhlédnutí","live":"Živé přenosy","upcoming":"Nadcházející premiéry","preview":"Vypnout náhledy videí","refresh":"Obnovit domovskou stránku","minimum":"Minimum zhlédnutí","black":"Blokovaná slova","spoilers":"Ochrana před spoilery","cancel":"Zrušit","start":"Spustit","delete":"Smazat","all":"Všechny odběry","today":"Dnes","top":"Nejsledovanější kanály","clear":"Vymazat statistiky","added":"Přidaná tlačítka","newfolder":"Nová složka","off":"Vyberte funkce a zapněte vypínač dole.","liveBadge":"ŽIVĚ","upcomingBadge":"Premiéra","viewWord":"zhlédnutí","help":{"bookmarks":"Uloží snímek a pozici","pauseTimer":"Pozastaví po zvolené době","cinema":"Ztmaví okolí videa","frames":"Posun o snímek při pauze","oled":"Čistě černé pozadí","stats":"Měří čas na tomto zařízení","shorts":"Odebere Shorts z videí a postranní lišty","watched":"Filtruje podle zhlédnutého podílu","live":"Skryje probíhající přenosy","upcoming":"Skryje naplánované premiéry","preview":"Nespustí video při najetí myší","refresh":"Přidá tlačítko na hlavní stránku","minEnabled":"Videa bez počtu zůstanou","blackEnabled":"Skryje odpovídající názvy","spoilerEnabled":"Kliknutím zrušíte rozmazání","copy":"Odstraní sledovací parametry","thumb":"Otevře nejlepší dostupný obrázek","saveThumb":"Uloží jako JPEG","remind":"Otevřete video z oznámení","snooze":"Po uplynutí doby se znovu zobrazí","similar":"Hledá podle názvu","search":"Jen v tomto kanálu","folder":"Filtruje odběry podle složky","on":"Vypnutí zastaví měření a zachová nastavení","comma":"Oddělte čárkami","empty":"Žádné položky","reveal":"Kliknutím zobrazíte"}},"ar":{"queue":"إضافة إلى قائمة المحتوى التالي","later":"حفظ في قائمة المشاهدة لاحقًا","playlist":"حفظ في قائمة تشغيل","download":"تنزيل","share":"مشاركة","interest":"لا يهمني","recommend":"عدم اقتراح القناة","report":"إبلاغ","clip":"مقطع","thanks":"شكرًا","save":"حفظ","removeLater":"إزالة من المشاهدة لاحقًا","copy":"نسخ رابط مختصر","thumb":"عرض الصورة المصغرة","saveThumb":"تنزيل الصورة المصغرة","remind":"تذكيري لاحقًا","snooze":"إخفاء مؤقت","similar":"البحث عن فيديوهات مشابهة","search":"البحث في القناة","folder":"إضافة القناة إلى مجلد","Player":"المشغّل","Feed":"الخلاصة","Folders":"المجلدات","Time":"الوقت","Menu":"القائمة","on":"المفتاح الرئيسي","hide":"إخفاء","bookmarks":"علامات زمنية","pauseTimer":"مؤقت الإيقاف","cinema":"وضع السينما","frames":"التنقل بين الإطارات","oled":"وضع OLED","stats":"تسجيل وقت المشاهدة","shorts":"Shorts","watched":"الفيديوهات التي شاهدتها","threshold":"نسبة المشاهدة","live":"البث المباشر","upcoming":"العروض الأولى القادمة","preview":"إيقاف معاينة الفيديو","refresh":"تحديث الصفحة الرئيسية","minimum":"الحد الأدنى للمشاهدات","black":"الكلمات المحظورة","spoilers":"منع حرق الأحداث","cancel":"إلغاء","start":"بدء","delete":"حذف","all":"كل الاشتراكات","today":"اليوم","top":"القنوات الأكثر مشاهدة","clear":"مسح الإحصاءات","added":"أزرار إضافية","newfolder":"مجلد جديد","off":"اختر الميزات ثم شغّل المفتاح أدناه.","liveBadge":"مباشر","upcomingBadge":"العرض الأول","viewWord":"مشاهدة","help":{"bookmarks":"حفظ الصورة وموضع التشغيل","pauseTimer":"إيقاف مؤقت بعد المدة المحددة","cinema":"تعتيم ما حول الفيديو","frames":"توقف وانتقل إطارًا واحدًا","oled":"خلفية سوداء تمامًا","stats":"حساب وقت التشغيل على هذا الجهاز","shorts":"إزالة المقاطع القصيرة من الخلاصة والشريط الجانبي","watched":"التصفية حسب نسبة المشاهدة","live":"إخفاء البث الجاري","upcoming":"إخفاء العروض المجدولة","preview":"منع التشغيل عند تمرير المؤشر","refresh":"إضافة زر للصفحة الرئيسية","minEnabled":"تبقى الفيديوهات بلا عداد ظاهرة","blackEnabled":"إخفاء العناوين المطابقة","spoilerEnabled":"انقر لإزالة التمويه","copy":"إزالة معلمات التتبع","thumb":"فتح أفضل صورة متاحة","saveThumb":"حفظ بصيغة JPEG","remind":"افتح الفيديو من الإشعار","snooze":"يظهر مجددًا بعد انتهاء المدة","similar":"البحث باستخدام العنوان","search":"البحث في هذه القناة فقط","folder":"تصفية الاشتراكات حسب المجلد","on":"يوقف التعطيل التتبع ويحفظ الإعدادات","comma":"افصل بفواصل","empty":"لا توجد عناصر","reveal":"انقر للعرض"}},"hu":{"queue":"Hozzáadás a várólistához","later":"Mentés a Megnézendő videók közé","playlist":"Mentés lejátszási listára","download":"Letöltés","share":"Megosztás","interest":"Nem érdekel","recommend":"Ne ajánld ezt a csatornát","report":"Bejelentés","clip":"Klip","thanks":"Köszönet","save":"Mentés","removeLater":"Eltávolítás a Megnézendő videók közül","copy":"Tiszta link másolása","thumb":"Bélyegkép megnyitása","saveThumb":"Bélyegkép letöltése","remind":"Emlékeztetés később","snooze":"Ideiglenes elrejtés","similar":"Hasonló videók keresése","search":"Keresés a csatornán","folder":"Csatorna mappába helyezése","Player":"Lejátszó","Feed":"Hírfolyam","Folders":"Mappák","Time":"Idő","Menu":"Menü","on":"Főkapcsoló","hide":"Elrejtés","bookmarks":"Időbélyeges könyvjelzők","pauseTimer":"Szünetidőzítő","cinema":"Mozi mód","frames":"Képkockánként","oled":"OLED mód","stats":"Nézési idő mérése","shorts":"Shorts","watched":"Megnézett videók","threshold":"Megnézési küszöb","live":"Élő adások","upcoming":"Közelgő premierek","preview":"Előnézetek kikapcsolása","refresh":"Kezdőlap frissítése","minimum":"Minimális megtekintés","black":"Tiltott szavak","spoilers":"Spoilervédelem","cancel":"Mégse","start":"Indítás","delete":"Törlés","all":"Összes feliratkozás","today":"Ma","top":"Legnézettebb csatornák","clear":"Statisztika törlése","added":"Extra gombok","newfolder":"Új mappa","off":"Válassz funkciókat és kapcsold be lent a főkapcsolót.","liveBadge":"ÉLŐ","upcomingBadge":"Premier","viewWord":"megtekintés","help":{"bookmarks":"Kép és pozíció mentése","pauseTimer":"Szünet a megadott idő után","cinema":"A videó környezetének sötétítése","frames":"Léptetés szünetben egy képkockával","oled":"Tiszta fekete háttér","stats":"Helyi időmérés","shorts":"Shorts eltávolítása a hírfolyamból és az oldalsávról","watched":"Szűrés a megtekintett arány szerint","live":"Élő adások elrejtése","upcoming":"Ütemezett premierek elrejtése","preview":"Ne induljon el rámutatáskor","refresh":"Gomb hozzáadása a kezdőlaphoz","minEnabled":"A számláló nélküli videók maradnak","blackEnabled":"Egyező címek elrejtése","spoilerEnabled":"Kattints az elmosás feloldásához","copy":"Követési paraméterek törlése","thumb":"Legjobb elérhető kép megnyitása","saveThumb":"Mentés JPEG-ként","remind":"Megnyitás az értesítésből","snooze":"Az idő lejártával újra megjelenik","similar":"Keresés cím alapján","search":"Csak ezen a csatornán","folder":"Feliratkozások szűrése mappa szerint","on":"Kikapcsolva leáll a mérés, a beállítások megmaradnak","comma":"Vesszővel válaszd el","empty":"Nincs elem","reveal":"Kattints a megjelenítéshez"}},"ro":{"queue":"Adaugă în coadă","later":"Salvează în Vizionează mai târziu","playlist":"Salvează în playlist","download":"Descarcă","share":"Trimite","interest":"Nu mă interesează","recommend":"Nu recomanda canalul","report":"Raportează","clip":"Clip","thanks":"Mulțumiri","save":"Salvează","removeLater":"Elimină din Vizionează mai târziu","copy":"Copiază linkul curat","thumb":"Vezi miniatura","saveThumb":"Descarcă miniatura","remind":"Amintește-mi mai târziu","snooze":"Ascunde temporar","similar":"Caută videoclipuri similare","search":"Caută pe acest canal","folder":"Adaugă canalul în dosar","Player":"Player","Feed":"Flux","Folders":"Dosare","Time":"Timp","Menu":"Meniu","on":"Comutator principal","hide":"Ascunde","bookmarks":"Marcaje temporale","pauseTimer":"Temporizator de pauză","cinema":"Mod cinema","frames":"Cadru cu cadru","oled":"Mod OLED","stats":"Înregistrează durata vizionării","shorts":"Shorts","watched":"Videoclipuri vizionate","threshold":"Prag de vizionare","live":"Transmisiuni live","upcoming":"Premiere viitoare","preview":"Dezactivează previzualizările","refresh":"Reîncarcă pagina principală","minimum":"Vizionări minime","black":"Cuvinte blocate","spoilers":"Protecție contra spoilerelor","cancel":"Anulează","start":"Începe","delete":"Șterge","all":"Toate abonamentele","today":"Astăzi","top":"Canale populare","clear":"Șterge statisticile","added":"Butoane adăugate","newfolder":"Dosar nou","off":"Alege funcțiile și activează comutatorul de jos.","liveBadge":"LIVE","upcomingBadge":"Premieră","viewWord":"vizionări","help":{"bookmarks":"Salvează cadrul și poziția","pauseTimer":"Pauză după timpul ales","cinema":"Întunecă zona din jurul clipului","frames":"Avans sau revenire cu un cadru în pauză","oled":"Fundal negru pur","stats":"Măsoară timpul pe acest dispozitiv","shorts":"Elimină Shorts din flux și bara laterală","watched":"Filtrează după procentul vizionat","live":"Ascunde transmisiunile active","upcoming":"Ascunde premierele programate","preview":"Oprește redarea la trecerea cursorului","refresh":"Adaugă un buton pe pagina principală","minEnabled":"Păstrează clipurile fără contor","blackEnabled":"Ascunde titlurile potrivite","spoilerEnabled":"Apasă pentru a elimina estomparea","copy":"Elimină parametrii de urmărire","thumb":"Deschide cea mai bună imagine","saveThumb":"Salvează în JPEG","remind":"Deschide din notificare","snooze":"Reapare după intervalul ales","similar":"Caută după titlu","search":"Caută doar pe acest canal","folder":"Filtrează abonamentele după dosar","on":"Oprirea întrerupe măsurarea și păstrează setările","comma":"Separă prin virgule","empty":"Niciun element","reveal":"Apasă pentru afișare"}},"el":{"queue":"Προσθήκη στην ουρά","later":"Αποθήκευση στην Παρακολούθηση αργότερα","playlist":"Αποθήκευση σε playlist","download":"Λήψη","share":"Κοινοποίηση","interest":"Δεν με ενδιαφέρει","recommend":"Να μην προτείνεται το κανάλι","report":"Αναφορά","clip":"Κλιπ","thanks":"Ευχαριστίες","save":"Αποθήκευση","removeLater":"Κατάργηση από την Παρακολούθηση αργότερα","copy":"Αντιγραφή καθαρού συνδέσμου","thumb":"Προβολή μικρογραφίας","saveThumb":"Λήψη μικρογραφίας","remind":"Υπενθύμιση αργότερα","snooze":"Προσωρινή απόκρυψη","similar":"Αναζήτηση παρόμοιων βίντεο","search":"Αναζήτηση στο κανάλι","folder":"Προσθήκη καναλιού σε φάκελο","Player":"Προβολή","Feed":"Ροή","Folders":"Φάκελοι","Time":"Χρόνος","Menu":"Μενού","on":"Κεντρικός διακόπτης","hide":"Απόκρυψη","bookmarks":"Σελιδοδείκτες χρόνου","pauseTimer":"Χρονόμετρο παύσης","cinema":"Λειτουργία σινεμά","frames":"Καρέ καρέ","oled":"Λειτουργία OLED","stats":"Καταγραφή χρόνου προβολής","shorts":"Shorts","watched":"Προβληθέντα βίντεο","threshold":"Όριο προβολής","live":"Ζωντανές ροές","upcoming":"Προσεχείς πρεμιέρες","preview":"Απενεργοποίηση προεπισκοπήσεων","refresh":"Ανανέωση αρχικής","minimum":"Ελάχιστες προβολές","black":"Αποκλεισμένες λέξεις","spoilers":"Προστασία από σπόιλερ","cancel":"Ακύρωση","start":"Έναρξη","delete":"Διαγραφή","all":"Όλες οι συνδρομές","today":"Σήμερα","top":"Κορυφαία κανάλια","clear":"Εκκαθάριση στατιστικών","added":"Πρόσθετα κουμπιά","newfolder":"Νέος φάκελος","off":"Επίλεξε λειτουργίες και ενεργοποίησε τον διακόπτη παρακάτω.","liveBadge":"ΖΩΝΤΑΝΑ","upcomingBadge":"Πρεμιέρα","viewWord":"προβολές","help":{"bookmarks":"Αποθήκευση εικόνας και θέσης","pauseTimer":"Παύση μετά τον επιλεγμένο χρόνο","cinema":"Σκοτεινιάζει την περιοχή γύρω από το βίντεο","frames":"Μετακίνηση κατά ένα καρέ σε παύση","oled":"Απόλυτα μαύρο φόντο","stats":"Μέτρηση σε αυτή τη συσκευή","shorts":"Αφαίρεση Shorts από τη ροή και την πλαϊνή μπάρα","watched":"Φίλτρο κατά ποσοστό προβολής","live":"Απόκρυψη ενεργών μεταδόσεων","upcoming":"Απόκρυψη προγραμματισμένων προβολών","preview":"Χωρίς αναπαραγωγή κατά την κατάδειξη","refresh":"Προσθήκη κουμπιού στην αρχική","minEnabled":"Βίντεο χωρίς μετρητή παραμένουν ορατά","blackEnabled":"Απόκρυψη αντίστοιχων τίτλων","spoilerEnabled":"Κλικ για κατάργηση θόλωσης","copy":"Αφαίρεση παραμέτρων παρακολούθησης","thumb":"Άνοιγμα καλύτερης διαθέσιμης εικόνας","saveThumb":"Αποθήκευση JPEG","remind":"Άνοιγμα από ειδοποίηση","snooze":"Επανεμφάνιση μετά τη λήξη","similar":"Αναζήτηση με τον τίτλο","search":"Μόνο σε αυτό το κανάλι","folder":"Φίλτρο συνδρομών ανά φάκελο","on":"Η απενεργοποίηση σταματά τη μέτρηση και διατηρεί τις ρυθμίσεις","comma":"Διαχωρισμός με κόμμα","empty":"Δεν υπάρχουν στοιχεία","reveal":"Κλικ για εμφάνιση"}},"hi":{"queue":"कतार में जोड़ें","later":"बाद में देखें में सेव करें","playlist":"प्लेलिस्ट में सेव करें","download":"डाउनलोड करें","share":"शेयर करें","interest":"दिलचस्पी नहीं है","recommend":"चैनल के सुझाव न दें","report":"शिकायत करें","clip":"क्लिप","thanks":"धन्यवाद","save":"सेव करें","removeLater":"बाद में देखें से हटाएं","copy":"साफ़ लिंक कॉपी करें","thumb":"थंबनेल देखें","saveThumb":"थंबनेल डाउनलोड करें","remind":"बाद में याद दिलाएं","snooze":"कुछ समय के लिए छिपाएं","similar":"मिलते-जुलते वीडियो खोजें","search":"इस चैनल में खोजें","folder":"चैनल को फ़ोल्डर में जोड़ें","Player":"प्लेयर","Feed":"फ़ीड","Folders":"फ़ोल्डर","Time":"समय","Menu":"मेन्यू","on":"मुख्य स्विच","hide":"छिपाएं","bookmarks":"समय के बुकमार्क","pauseTimer":"पॉज़ टाइमर","cinema":"सिनेमा मोड","frames":"फ़्रेम नियंत्रण","oled":"OLED मोड","stats":"देखने का समय दर्ज करें","shorts":"Shorts","watched":"देखे गए वीडियो","threshold":"देखा गया प्रतिशत","live":"लाइव स्ट्रीम","upcoming":"आने वाले प्रीमियर","preview":"वीडियो प्रीव्यू बंद करें","refresh":"होम पेज रीफ़्रेश करें","minimum":"कम से कम व्यू","black":"ब्लॉक किए गए शब्द","spoilers":"स्पॉइलर से बचाव","cancel":"रद्द करें","start":"शुरू करें","delete":"हटाएं","all":"सभी सदस्यताएं","today":"आज","top":"सबसे ज़्यादा देखे गए चैनल","clear":"आंकड़े मिटाएं","added":"अतिरिक्त बटन","newfolder":"नया फ़ोल्डर","off":"सुविधाएं चुनकर नीचे का मुख्य स्विच चालू करें।","liveBadge":"लाइव","upcomingBadge":"प्रीमियर","viewWord":"व्यू","help":{"bookmarks":"फ़्रेम और वीडियो की स्थिति सेव करें","pauseTimer":"चुने गए समय के बाद रोकें","cinema":"वीडियो के आसपास अंधेरा करें","frames":"रोककर एक फ़्रेम आगे या पीछे जाएं","oled":"पूरी तरह काला बैकग्राउंड","stats":"इसी डिवाइस पर समय दर्ज करें","shorts":"फ़ीड और साइडबार से Shorts हटाएं","watched":"देखे गए प्रतिशत से फ़िल्टर करें","live":"चल रहे लाइव वीडियो छिपाएं","upcoming":"तय किए गए प्रीमियर छिपाएं","preview":"माउस ले जाने पर वीडियो न चलाएं","refresh":"होम पेज पर बटन जोड़ें","minEnabled":"बिना गिनती वाले वीडियो दिखते रहेंगे","blackEnabled":"मिलते हुए शीर्षक छिपाएं","spoilerEnabled":"धुंधलापन हटाने के लिए क्लिक करें","copy":"ट्रैकिंग पैरामीटर हटाएं","thumb":"उपलब्ध सबसे अच्छी तस्वीर खोलें","saveThumb":"JPEG में सेव करें","remind":"सूचना से वीडियो खोलें","snooze":"समय पूरा होने पर फिर दिखाएं","similar":"शीर्षक से खोजें","search":"सिर्फ़ इसी चैनल में खोजें","folder":"सदस्यताओं को फ़ोल्डर से फ़िल्टर करें","on":"बंद करने से गिनती रुकती है और सेटिंग बनी रहती हैं","comma":"कॉमा से अलग करें","empty":"कोई आइटम नहीं","reveal":"दिखाने के लिए क्लिक करें"}},"es-ES":{"queue":"Añadir a la cola","later":"Guardar en Ver más tarde","playlist":"Guardar en una lista de reproducción","download":"Descargar","share":"Compartir","interest":"No me interesa","recommend":"No recomendarme este canal","report":"Denunciar","clip":"Clip","thanks":"Gracias","save":"Guardar","removeLater":"Eliminar de Ver más tarde","copy":"Copiar enlace limpio","thumb":"Ver miniatura","saveThumb":"Descargar miniatura","remind":"Recordarme más tarde","snooze":"Ocultar temporalmente","similar":"Buscar vídeos similares","search":"Buscar en este canal","folder":"Añadir canal a carpeta","Player":"Reproductor","Feed":"Inicio","Folders":"Carpetas","Time":"Tiempo","Menu":"Menú","on":"Activación general","hide":"Ocultar","bookmarks":"Marcadores de tiempo","pauseTimer":"Temporizador de pausa","cinema":"Modo cine","frames":"Control por cuadro","oled":"Modo OLED","stats":"Registrar tiempo de reproducción","shorts":"Shorts","watched":"Vídeos vistos","threshold":"Porcentaje visto","live":"Emisiones en directo","upcoming":"Próximos estrenos","preview":"Desactivar vistas previas","refresh":"Botón para actualizar el inicio","minimum":"Visualizaciones mínimas","black":"Palabras bloqueadas","spoilers":"Protección contra spoilers","cancel":"Cancelar","start":"Iniciar","delete":"Eliminar","all":"Todas las suscripciones","today":"Hoy","top":"Canales más vistos","clear":"Borrar estadísticas","added":"Botones adicionales","newfolder":"Nueva carpeta","off":"Elige las funciones y activa el interruptor de abajo.","liveBadge":"EN DIRECTO","upcomingBadge":"Próximo estreno","viewWord":"visualizaciones","help":{"bookmarks":"Guarda la imagen y la posición","pauseTimer":"Pausa el vídeo tras el tiempo elegido","cinema":"Oscurece el entorno","frames":"Avanza o retrocede un fotograma en pausa","oled":"Fondo negro puro","stats":"Registra la reproducción en este dispositivo","shorts":"Quita los Shorts del inicio y la barra lateral","watched":"Filtra por porcentaje visto","live":"Oculta emisiones activas","upcoming":"Oculta estrenos programados","preview":"Evita la reproducción al pasar el cursor","refresh":"Añade un botón en el inicio","minEnabled":"Mantiene vídeos sin conteo","blackEnabled":"Oculta títulos coincidentes","spoilerEnabled":"Haz clic para revelar el contenido borroso","copy":"Elimina parámetros de seguimiento","thumb":"Abre la imagen de mayor calidad disponible","saveThumb":"Guarda un JPEG","remind":"Abre el vídeo desde una notificación","snooze":"Vuelve a aparecer al vencer el plazo","similar":"Usa el título para buscar","search":"Limita la búsqueda al creador","folder":"Filtra las suscripciones por carpeta","on":"Al apagar se detiene el registro y se conservan los ajustes","comma":"Separa con comas","empty":"Sin elementos","reveal":"Haz clic para mostrar"}},"pt-PT":{"queue":"Adicionar à fila de espera","later":"Guardar em Ver mais tarde","playlist":"Guardar na lista de reprodução","download":"Transferir","share":"Partilhar","interest":"Não me interessa","recommend":"Não recomendar o canal","report":"Denunciar","clip":"Clipe","thanks":"Obrigado","save":"Guardar","removeLater":"Remover de Ver mais tarde","copy":"Copiar link limpo","thumb":"Ver miniatura","saveThumb":"Transferir miniatura","remind":"Lembrar-me mais tarde","snooze":"Ocultar temporariamente","similar":"Procurar vídeos semelhantes","search":"Pesquisar neste canal","folder":"Adicionar canal à pasta","Player":"Leitor","Feed":"Feed","Folders":"Pastas","Time":"Tempo","Menu":"Menu","on":"Ativação geral","hide":"Ocultar","bookmarks":"Marcadores de tempo","pauseTimer":"Temporizador de pausa","cinema":"Modo cinema","frames":"Controle por quadro","oled":"Modo OLED","stats":"Registar tempo de visualização","shorts":"Shorts","watched":"Vídeos vistos","threshold":"Porcentagem assistida","live":"Transmissões em direto","upcoming":"Próximas estreias","preview":"Desativar pré-visualizações","refresh":"Atualizar página inicial","minimum":"Mínimo de visualizações","black":"Palavras bloqueadas","spoilers":"Proteção contra spoilers","cancel":"Cancelar","start":"Iniciar","delete":"Eliminar","all":"Todas as subscrições","today":"Hoje","top":"Canais mais vistos","clear":"Limpar estatísticas","added":"Botões extras","newfolder":"Nova pasta","off":"Escolha as funções e ative o interruptor abaixo.","liveBadge":"EM DIRETO","upcomingBadge":"Estreia em","viewWord":"visualizações","help":{"bookmarks":"Guarda a imagem e a posição","pauseTimer":"Pausa após o tempo escolhido","cinema":"Escurece os arredores","frames":"Avança ou recua um quadro em pausa","oled":"Fundo preto puro","stats":"Regista a reprodução neste dispositivo","shorts":"Remove Shorts do início e da barra lateral","watched":"Filtra pela porcentagem assistida","live":"Oculta transmissões em andamento","upcoming":"Oculta estreias agendadas","preview":"Impede a reprodução ao passar o rato","refresh":"Adiciona um botão na página inicial","minEnabled":"Mantém vídeos sem contagem","blackEnabled":"Oculta títulos correspondentes","spoilerEnabled":"Clique para revelar o conteúdo desfocado","copy":"Remove parâmetros de rastreamento","thumb":"Abre a melhor imagem disponível","saveThumb":"Guarda em JPEG","remind":"Abra o vídeo pela notificação","snooze":"Volta a aparecer ao fim do prazo","similar":"Usa o título na busca","search":"Busca apenas neste canal","folder":"Filtra subscrições por pasta","on":"Desativar interrompe o registro e mantém os ajustes","comma":"Separe por vírgulas","empty":"Sem itens","reveal":"Clique para revelar"}}};
const names={"en":"English","zh-CN":"简体中文","zh-TW":"繁體中文",ja:"日本語",ko:"한국어","es-419":"Español (Latinoamérica)","es-ES":"Español (España)","pt-BR":"Português (Brasil)","pt-PT":"Português (Portugal)",ru:"Русский",de:"Deutsch",fr:"Français",it:"Italiano",pl:"Polski",tr:"Türkçe",uk:"Українська",th:"ไทย",id:"Bahasa Indonesia",vi:"Tiếng Việt",cs:"Čeština",ar:"العربية",hu:"Magyar",ro:"Română",el:"Ελληνικά",hi:"हिन्दी"};
function resolveLang(value){
 if(Object.hasOwn(names,value))return value;
 const tag=String(value||"").toLowerCase(),base=tag.split("-")[0];
 if(base==="zh")return /hant|tw|hk|mo/.test(tag)?"zh-TW":"zh-CN";
 if(base==="pt")return tag==="pt-pt"?"pt-PT":"pt-BR";
 if(base==="es")return tag==="es-es"||tag==="es"?"es-ES":"es-419";
 return Object.hasOwn(names,base)?base:"en";
}
const locale=()=>resolveLang(prefs.language||navigator.language);
const tr=k=>packs[locale()][k]??packs.en[k]??k;
const helpText=k=>packs[locale()].help?.[k];
const unit=(n,u)=>new Intl.NumberFormat(locale(),{style:"unit",unit:u,unitDisplay:"short"}).format(n);

const dialogText={"zh-CN":"||||无法使用","zh-TW":"||||無法使用","ja":"||||利用できません","ko":"||||사용 불가","es-419":"||||No disponible","es-ES":"||||No disponible","pt-BR":"||||Indisponível","pt-PT":"||||Indisponível","ru":"||||Недоступно","de":"||||Nicht verfügbar","fr":"||||Indisponible","it":"||||Non disponibile","pl":"||||Niedostępne","tr":"||||Kullanılamıyor","uk":"||||Недоступно","th":"||||ไม่พร้อมใช้งาน","id":"||||Tidak tersedia","vi":"||||Không khả dụng","cs":"||||Nedostupné","ar":"||||غير متاح","hu":"||||Nem érhető el","ro":"||||Indisponibil","el":"||||Μη διαθέσιμο","hi":"||||उपलब्ध नहीं"};
;
const actions={copy:"Copy clean link",thumb:"View thumbnail",saveThumb:"Download thumbnail",remind:"Remind me later",snooze:"Temporarily hide",similar:"Search similar videos",search:"Search this channel",folder:"Add channel to folder"};
const stock={queue:"Add to queue",later:"Save to Watch Later",playlist:"Save to playlist",download:"Download",share:"Share",interest:"Not interested",recommend:"Don't recommend channel",report:"Report",clip:"Clip",thanks:"Thanks",save:"Save",removeLater:"Remove from Watch Later"};
const defaults={...Object.fromEntries([...Object.keys(stock)].map(k=>[k,true])),...Object.fromEntries(Object.keys(actions).map(k=>[k,false])),language:"",shorts:false,playables:false,on:true,folder:true,dislike:false,pauseTimer:false,blackEnabled:false,spoilerEnabled:false,minEnabled:false,light:false,watched:false,live:false,upcoming:false,preview:false,refresh:false,oled:false,cinema:false,stats:false,frames:false,threshold:90,minimum:0,black:"",spoilers:"",folders:[],filter:"",hidden:{}};
const prefs={...defaults};
const stored=k=>k==="folder"?"v212_folder":Object.hasOwn(stock,k)||Object.hasOwn(actions,k)||k==="shorts"||k==="light"?"v2_"+k:k;
const dayKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const clock=n=>!Number.isFinite(n)?"Live":[Math.floor(n/3600)||null,Math.floor(n/60)%60,Math.floor(n)%60].filter(x=>x!==null).map((x,i)=>i?String(x).padStart(2,"0"):x).join(":");
const watchURL=(id,t=0)=>"https://www.youtube.com/watch?v="+id+"&t="+Math.floor(t)+"s";



Object.assign(prefs,{folder:false,on:false,pro:false})
Object.assign(defaults,{palette:null,bindings:{},limits:null})
const premiumKeys=["stats","folder","folders","filter","palette","bindings","limits"]
const readPrefix=async pattern=>chrome.storage.local.get((await chrome.storage.local.getKeys()).filter(k=>pattern.test(k)))
const put=patch=>chrome.storage.local.set(Object.fromEntries(Object.entries(patch).map(([k,v])=>[stored(k),v])))
const ask=(type,data={})=>chrome.runtime.sendMessage({type,...data})
const save=patch=>Object.keys(patch).some(k=>premiumKeys.includes(k))?ask("premium",{patch}):put(patch)
const subscribers=[]
let revision=0,expiry
function subscribe(render){
 subscribers.push(render)
 if(subscribers.length>1)return
 async function refresh(keys){
  const seq=++revision
  const access={pro:false,status:"coming_soon",until:0}
  const pro=false
  const names=Object.keys(defaults).filter(k=>pro||!premiumKeys.includes(k))
  const data=await chrome.storage.local.get(names.map(stored))
  if(seq!==revision)return
  if(!prefs.ready||prefs.pro!==pro)keys=Object.keys(defaults)
  Object.assign(prefs,defaults,{pro,status:access?.status})
  for(const k of names)prefs[k]=data[stored(k)]??defaults[k]
  if(!pro)prefs.folder=false
  clearTimeout(expiry)
  if(pro&&access.until<Number.MAX_SAFE_INTEGER)expiry=setTimeout(()=>refresh(Object.keys(defaults)),Math.max(100,access.until-Date.now()+1))
  prefs.ready=true;for(const fn of subscribers)fn(keys)
 }
 chrome.storage.onChanged.addListener((c,area)=>{
  if(area!=="local")return
  const keys=Object.keys(defaults).filter(k=>Object.hasOwn(c,stored(k)))
  if(keys.length||c.accessRevision)refresh(c.accessRevision?Object.keys(defaults):keys)
 })
 refresh(Object.keys(defaults))
}
function contrast(a,b){
 const lum=s=>s.slice(1).match(/../g).reduce((n,v,i)=>{
  const x=parseInt(v,16)/255
  return n+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 },.05)
 return Math.max(lum(a)/lum(b),lum(b)/lum(a))
}
function readable(p){
 return p&&["base","panel","ink","accent"].every(k=>/^#[a-f0-9]{6}$/i.test(p[k]))&&[p.base,p.panel].every(bg=>[p.ink,p.accent].every(c=>contrast(bg,c)>=4.5))
}
const hotActions=["bookmarks","cinema","oled","shorts","prev","next"]
function validPatch(p,ui){
 return p&&Object.entries(p).every(([k,v])=>{
  if(k==="folders")return Array.isArray(v)&&v.every(f=>typeof f?.name==="string"&&Array.isArray(f.channels)&&f.channels.every(c=>typeof c.name==="string"&&/^\/(@|channel\/|c\/|user\/)/.test(c.path)))
  if(!ui)return false
  if(k==="filter")return typeof v==="string"
  if(k==="stats"||k==="folder")return typeof v==="boolean"
  if(k==="palette")return v===null||readable(v)
  if(k==="bindings")return v&&Object.entries(v).every(([a,b])=>hotActions.includes(a)&&/^[A-Z0-9]$/.test(b))&&new Set(Object.values(v)).size===Object.keys(v).length
  if(k==="limits")return v&&["daily","weekly"].every((x,i)=>Number.isInteger(v[x])&&v[x]>=0&&v[x]<=(i?10080:1440))&&["near","hit","screen"].every(x=>typeof v[x]==="boolean")
  return false
 })
}

;
const wordKeys="upgrade studio support basic plans profiles schedule themes keys limits export data new rename copyProfile apply from to reset base panel ink accent daily weekly notify screen buy restore check code once final unavailable failed cancelled pending invalid revoked expired continue categories channels hours".split(" ")
const catalog={}
for(const raw of `en|Upgrade to Pro|Settings|Support|Free|Plans|Profiles|Schedule|Themes|Shortcuts|Viewing limits|Export|Local data|New|Rename|Duplicate|Apply|From|To|Reset|Background|Surface|Text|Accent|Daily|Weekly|Notify|Reminder screen|Buy Pro|Restore purchase|Check status|Recovery code|One payment. No subscription.|All sales are final and non-refundable except where required by law.|Unavailable|Failed|Cancelled|Pending|Invalid|Revoked|Expired|Continue|Categories|Channels|Hours
zh-CN|升级到 Pro|设置|支持|免费|方案|配置|计划|主题|快捷键|观看限制|导出|本地数据|新建|重命名|复制|应用|从|到|重置|背景|面板|文本|强调色|每日|每周|通知|提醒画面|购买 Pro|恢复购买|检查状态|恢复码|一次付款，无订阅。|除法律要求外，购买后不可退款。|不可用|失败|已取消|待处理|无效|已撤销|已过期|继续|类别|频道|小时
zh-TW|升級至 Pro|設定|支援|免費|方案|設定檔|排程|主題|快速鍵|觀看限制|匯出|本機資料|新增|重新命名|複製|套用|從|到|重設|背景|面板|文字|強調色|每日|每週|通知|提醒畫面|購買 Pro|還原購買|檢查狀態|復原碼|一次付款，無訂閱。|除法律要求外，購買後不可退款。|無法使用|失敗|已取消|處理中|無效|已撤銷|已過期|繼續|類別|頻道|小時
ja|Pro にアップグレード|設定|サポート|無料|プラン|プロファイル|スケジュール|テーマ|ショートカット|視聴制限|書き出し|ローカルデータ|新規|名前変更|複製|適用|開始|終了|リセット|背景|パネル|文字|アクセント|毎日|毎週|通知|リマインダー画面|Pro を購入|購入を復元|状態を確認|復元コード|買い切り。定期課金なし。|法令で定める場合を除き返金不可です。|利用不可|失敗|キャンセル済み|保留中|無効|取り消し済み|期限切れ|続行|カテゴリ|チャンネル|時間
ko|Pro로 업그레이드|설정|지원|무료|요금제|프로필|일정|테마|단축키|시청 제한|내보내기|로컬 데이터|새로 만들기|이름 변경|복제|적용|시작|종료|초기화|배경|패널|텍스트|강조색|매일|매주|알림|알림 화면|Pro 구매|구매 복원|상태 확인|복구 코드|일회 결제, 구독 없음.|법률에서 요구하는 경우를 제외하고 환불되지 않습니다.|사용 불가|실패|취소됨|대기 중|유효하지 않음|취소됨|만료됨|계속|카테고리|채널|시간
es-419|Mejorar a Pro|Ajustes|Ayuda|Gratis|Planes|Perfiles|Horario|Temas|Atajos|Límites de tiempo|Exportar|Datos locales|Nuevo|Renombrar|Duplicar|Aplicar|Desde|Hasta|Restablecer|Fondo|Panel|Texto|Acento|Diario|Semanal|Avisar|Pantalla de aviso|Comprar Pro|Restaurar compra|Verificar estado|Código de recuperación|Pago único sin suscripción.|Compra definitiva sin reembolso salvo cuando lo exija la ley.|No disponible|Error|Cancelado|Pendiente|No válido|Revocado|Caducado|Continuar|Categorías|Canales|Horas
pt-BR|Mudar para Pro|Ajustes|Suporte|Grátis|Planos|Perfis|Agenda|Temas|Atalhos|Limites de tempo|Exportar|Dados locais|Novo|Renomear|Duplicar|Aplicar|De|Até|Restaurar|Fundo|Painel|Texto|Destaque|Diário|Semanal|Avisar|Tela de aviso|Comprar Pro|Restaurar compra|Verificar estado|Código de recuperação|Pagamento único sem assinatura.|Compra final sem reembolso, exceto quando exigido por lei.|Indisponível|Falha|Cancelado|Pendente|Inválido|Revogado|Expirado|Continuar|Categorias|Canais|Horas
ru|Перейти на Pro|Настройки|Помощь|Бесплатно|Тарифы|Профили|Расписание|Темы|Сочетания клавиш|Лимиты просмотра|Экспорт|Локальные данные|Создать|Переименовать|Дублировать|Применить|С|До|Сброс|Фон|Панель|Текст|Акцент|В день|В неделю|Уведомить|Экран напоминания|Купить Pro|Восстановить покупку|Проверить статус|Код восстановления|Разовая оплата без подписки.|Покупка окончательна. Возврат только по закону.|Недоступно|Ошибка|Отменено|Ожидание|Недействительно|Отозвано|Истекло|Продолжить|Категории|Каналы|Часы
de|Auf Pro upgraden|Einstellungen|Hilfe|Kostenlos|Tarife|Profile|Zeitplan|Designs|Tastenkürzel|Zeitlimits|Export|Lokale Daten|Neu|Umbenennen|Duplizieren|Anwenden|Von|Bis|Zurücksetzen|Hintergrund|Fläche|Text|Akzent|Täglich|Wöchentlich|Benachrichtigen|Hinweisbildschirm|Pro kaufen|Kauf wiederherstellen|Status prüfen|Wiederherstellungscode|Einmalzahlung ohne Abo.|Kauf endgültig. Erstattung nur bei gesetzlicher Pflicht.|Nicht verfügbar|Fehler|Abgebrochen|Ausstehend|Ungültig|Widerrufen|Abgelaufen|Weiter|Kategorien|Kanäle|Stunden
fr|Passer à Pro|Réglages|Aide|Gratuit|Offres|Profils|Planning|Thèmes|Raccourcis|Limites de visionnage|Exporter|Données locales|Créer|Renommer|Dupliquer|Appliquer|De|À|Réinitialiser|Fond|Panneau|Texte|Accent|Par jour|Par semaine|Alerte|Écran de rappel|Acheter Pro|Restaurer l’achat|Vérifier le statut|Code de récupération|Paiement unique sans abonnement.|Achat définitif sans remboursement sauf obligation légale.|Indisponible|Échec|Annulé|En attente|Invalide|Révoqué|Expiré|Continuer|Catégories|Chaînes|Heures
it|Passa a Pro|Impostazioni|Aiuto|Gratis|Piani|Profili|Orari|Temi|Scorciatoie|Limiti di visione|Esporta|Dati locali|Nuovo|Rinomina|Duplica|Applica|Da|A|Ripristina|Sfondo|Pannello|Testo|Accento|Giornaliero|Settimanale|Avvisa|Schermata promemoria|Acquista Pro|Ripristina acquisto|Controlla stato|Codice di recupero|Pagamento unico senza abbonamento.|Acquisto definitivo senza rimborso salvo obblighi di legge.|Non disponibile|Errore|Annullato|In attesa|Non valido|Revocato|Scaduto|Continua|Categorie|Canali|Ore
pl|Przejdź na Pro|Ustawienia|Pomoc|Bezpłatny|Plany|Profile|Harmonogram|Motywy|Skróty|Limity oglądania|Eksport|Dane lokalne|Nowy|Zmień nazwę|Duplikuj|Zastosuj|Od|Do|Resetuj|Tło|Panel|Tekst|Akcent|Dziennie|Tygodniowo|Powiadom|Ekran przypomnienia|Kup Pro|Przywróć zakup|Sprawdź stan|Kod odzyskiwania|Jedna płatność bez subskrypcji.|Zakup ostateczny. Zwrot tylko gdy wymaga tego prawo.|Niedostępne|Błąd|Anulowano|Oczekiwanie|Nieprawidłowe|Cofnięto|Wygasło|Dalej|Kategorie|Kanały|Godziny
tr|Pro’ya geç|Ayarlar|Destek|Ücretsiz|Planlar|Profiller|Program|Temalar|Kısayollar|İzleme sınırları|Dışa aktar|Yerel veriler|Yeni|Adını değiştir|Çoğalt|Uygula|Başlangıç|Bitiş|Sıfırla|Arka plan|Panel|Metin|Vurgu|Günlük|Haftalık|Bildir|Hatırlatma ekranı|Pro satın al|Satın alımı geri yükle|Durumu kontrol et|Kurtarma kodu|Tek ödeme, abonelik yok.|Satış kesindir. Yasal zorunluluk dışında iade yoktur.|Kullanılamıyor|Başarısız|İptal edildi|Beklemede|Geçersiz|İptal edildi|Süresi doldu|Devam|Kategoriler|Kanallar|Saatler
uk|Перейти на Pro|Налаштування|Допомога|Безкоштовно|Плани|Профілі|Розклад|Теми|Комбінації клавіш|Ліміти перегляду|Експорт|Локальні дані|Створити|Перейменувати|Дублювати|Застосувати|Від|До|Скинути|Тло|Панель|Текст|Акцент|Щодня|Щотижня|Сповістити|Екран нагадування|Купити Pro|Відновити покупку|Перевірити стан|Код відновлення|Разова оплата без підписки.|Покупка остаточна. Повернення лише за законом.|Недоступно|Помилка|Скасовано|Очікування|Недійсне|Відкликано|Термін минув|Далі|Категорії|Канали|Години
th|อัปเกรดเป็น Pro|ตั้งค่า|ช่วยเหลือ|ฟรี|แผน|โปรไฟล์|ตารางเวลา|ธีม|ทางลัด|จำกัดเวลารับชม|ส่งออก|ข้อมูลในเครื่อง|ใหม่|เปลี่ยนชื่อ|ทำสำเนา|ใช้|จาก|ถึง|รีเซ็ต|พื้นหลัง|แผง|ข้อความ|สีเน้น|รายวัน|รายสัปดาห์|แจ้งเตือน|หน้าจอเตือน|ซื้อ Pro|กู้คืนการซื้อ|ตรวจสอบสถานะ|รหัสกู้คืน|จ่ายครั้งเดียว ไม่มีค่าสมาชิก|การซื้อถือเป็นที่สุด ไม่คืนเงินยกเว้นกฎหมายกำหนด|ไม่พร้อมใช้งาน|ล้มเหลว|ยกเลิกแล้ว|รอดำเนินการ|ไม่ถูกต้อง|ถูกเพิกถอน|หมดอายุ|ดำเนินการต่อ|หมวดหมู่|ช่อง|ชั่วโมง
id|Beralih ke Pro|Setelan|Bantuan|Gratis|Paket|Profil|Jadwal|Tema|Pintasan|Batas menonton|Ekspor|Data lokal|Baru|Ubah nama|Duplikat|Terapkan|Dari|Hingga|Atur ulang|Latar|Panel|Teks|Aksen|Harian|Mingguan|Beri tahu|Layar pengingat|Beli Pro|Pulihkan pembelian|Cek status|Kode pemulihan|Sekali bayar tanpa langganan.|Pembelian final tanpa pengembalian dana kecuali diwajibkan hukum.|Tidak tersedia|Gagal|Dibatalkan|Tertunda|Tidak valid|Dicabut|Kedaluwarsa|Lanjut|Kategori|Channel|Jam
vi|Nâng cấp Pro|Cài đặt|Hỗ trợ|Miễn phí|Gói|Hồ sơ|Lịch|Chủ đề|Phím tắt|Giới hạn xem|Xuất|Dữ liệu cục bộ|Tạo|Đổi tên|Nhân bản|Áp dụng|Từ|Đến|Đặt lại|Nền|Bảng|Chữ|Màu nhấn|Hằng ngày|Hằng tuần|Thông báo|Màn hình nhắc|Mua Pro|Khôi phục giao dịch|Kiểm tra trạng thái|Mã khôi phục|Trả một lần, không đăng ký.|Không hoàn tiền sau khi mua trừ khi luật yêu cầu.|Không có sẵn|Thất bại|Đã hủy|Đang chờ|Không hợp lệ|Đã thu hồi|Hết hạn|Tiếp tục|Danh mục|Kênh|Giờ
cs|Přejít na Pro|Nastavení|Pomoc|Zdarma|Plány|Profily|Rozvrh|Motivy|Zkratky|Limity sledování|Export|Místní data|Nový|Přejmenovat|Duplikovat|Použít|Od|Do|Obnovit|Pozadí|Panel|Text|Zvýraznění|Denně|Týdně|Upozornit|Obrazovka upozornění|Koupit Pro|Obnovit nákup|Ověřit stav|Kód obnovení|Jednorázová platba bez předplatného.|Nákup je konečný. Vrácení peněz pouze podle zákona.|Nedostupné|Chyba|Zrušeno|Čeká|Neplatné|Odvoláno|Vypršelo|Pokračovat|Kategorie|Kanály|Hodiny
ar|الترقية إلى Pro|الإعدادات|الدعم|مجاني|الخطط|الملفات الشخصية|الجدولة|السمات|الاختصارات|حدود المشاهدة|تصدير|البيانات المحلية|جديد|إعادة التسمية|تكرار|تطبيق|من|إلى|إعادة ضبط|الخلفية|اللوحة|النص|التمييز|يومي|أسبوعي|إشعار|شاشة تذكير|شراء Pro|استعادة الشراء|تحقق من الحالة|رمز الاسترداد|دفعة واحدة دون اشتراك.|الشراء نهائي ولا تسترد الأموال إلا إذا ألزم القانون بذلك.|غير متاح|فشل|ملغى|معلق|غير صالح|مسحوب|منتهي الصلاحية|متابعة|فئات|قنوات|ساعات
hu|Váltás Pro verzióra|Beállítások|Súgó|Ingyenes|Csomagok|Profilok|Ütemezés|Témák|Gyorsbillentyűk|Időkorlátok|Exportálás|Helyi adatok|Új|Átnevezés|Másolás|Alkalmaz|Kezdés|Vége|Visszaállítás|Háttér|Panel|Szöveg|Kiemelés|Napi|Heti|Értesítés|Emlékeztető képernyő|Pro vásárlása|Vásárlás visszaállítása|Állapot ellenőrzése|Helyreállítási kód|Egyszeri fizetés előfizetés nélkül.|A vásárlás végleges. Visszatérítés csak jogszabály alapján.|Nem érhető el|Hiba|Megszakítva|Függőben|Érvénytelen|Visszavonva|Lejárt|Tovább|Kategóriák|Csatornák|Órák
ro|Treci la Pro|Setări|Ajutor|Gratuit|Planuri|Profiluri|Program|Teme|Scurtături|Limite de vizionare|Export|Date locale|Nou|Redenumește|Duplică|Aplică|De la|Până la|Resetează|Fundal|Panou|Text|Accent|Zilnic|Săptămânal|Notificare|Ecran de avertizare|Cumpără Pro|Restabilește achiziția|Verifică starea|Cod de recuperare|Plată unică fără abonament.|Achiziție definitivă, fără rambursare, cu excepțiile impuse de lege.|Indisponibil|Eroare|Anulat|În așteptare|Nevalid|Revocat|Expirat|Continuă|Categorii|Canale|Ore
el|Αναβάθμιση σε Pro|Ρυθμίσεις|Βοήθεια|Δωρεάν|Πακέτα|Προφίλ|Πρόγραμμα|Θέματα|Συντομεύσεις|Όρια προβολής|Εξαγωγή|Τοπικά δεδομένα|Νέο|Μετονομασία|Αντιγραφή|Εφαρμογή|Από|Έως|Επαναφορά|Φόντο|Πίνακας|Κείμενο|Έμφαση|Ημερήσιο|Εβδομαδιαίο|Ειδοποίηση|Οθόνη υπενθύμισης|Αγορά Pro|Επαναφορά αγοράς|Έλεγχος κατάστασης|Κωδικός ανάκτησης|Εφάπαξ πληρωμή χωρίς συνδρομή.|Η αγορά είναι οριστική. Επιστροφές μόνο όπου απαιτεί ο νόμος.|Μη διαθέσιμο|Αποτυχία|Ακυρώθηκε|Σε αναμονή|Μη έγκυρο|Ανακλήθηκε|Έληξε|Συνέχεια|Κατηγορίες|Κανάλια|Ώρες
hi|Pro में अपग्रेड करें|सेटिंग|सहायता|मुफ़्त|प्लान|प्रोफ़ाइल|समय-सारणी|थीम|शॉर्टकट|देखने की सीमा|निर्यात|स्थानीय डेटा|नया|नाम बदलें|कॉपी बनाएँ|लागू करें|से|तक|रीसेट|पृष्ठभूमि|पैनल|टेक्स्ट|मुख्य रंग|दैनिक|साप्ताहिक|सूचना|रिमाइंडर स्क्रीन|Pro खरीदें|खरीद बहाल करें|स्थिति जाँचें|रिकवरी कोड|एक बार भुगतान, कोई सदस्यता नहीं।|खरीद अंतिम है। कानून के अनुसार ज़रूरी होने पर ही रिफ़ंड मिलेगा।|उपलब्ध नहीं|विफल|रद्द|लंबित|अमान्य|वापस लिया गया|समाप्त|जारी रखें|श्रेणियाँ|चैनल|घंटे`.split("\n")){
 const [code,...fields]=raw.split("|")
 if(fields.length!==wordKeys.length)throw Error(code)
 catalog[code]=Object.fromEntries(wordKeys.map((k,i)=>[k,fields[i]]))
}
catalog["es-ES"]={...catalog["es-419"],upgrade:"Pasar a Pro",check:"Comprobar estado"}
catalog["pt-PT"]={...catalog["pt-BR"],studio:"Definições",screen:"Ecrã de aviso",once:"Pagamento único sem subscrição."}
function word(k,lang=locale()){
 const v=catalog[lang]||catalog.en
 return v[k]||({Time:packs[lang].stats,Folders:packs[lang].Folders,near:v.notify+" · 90%",hit:v.notify+" · 100%",resume:"↻ "+v.schedule,free:v.basic,pro:"Pro ✓",success:"Pro ✓",restored:v.restore+" ✓",offline:"Offline",empty:"∅ "+v.data,contrast:v.ink+" / "+v.base,conflict:v.keys+" · "+v.invalid,off:"–"})[k]||k
}
Object.assign(catalog.en,{plans:"Plans & purchases",profiles:"Settings profiles",schedule:"Profile schedule",themes:"YouTube colours",keys:"Keyboard shortcuts",limits:"Viewing limits",export:"Export watch time",data:"My saved data",support:"Feedback & support",once:"Pay once. No subscription or renewal fees.",final:"Purchases are final and non-refundable except where required by law.",apply:"Switch profile",new:"Create profile",copyProfile:"Make a copy",check:"Check payment status",code:"Recovery code",basic:"Free",invalid:"Check your entry and try again.",failed:"That didn’t work. Try again or open Feedback & support.",Time:"Watch time",Folders:"Subscription folders",unavailable:"Purchases aren’t available in this build."})
const guideKeys="Time Folders profiles schedule themes keys limits export example noRules active add resume help badTime conflict contrast openVideo minutes import preview protect setup all mode".split(" ")
const guides={}
for(const row of `en|See when you watch most and which channels take up your time. Tracking is optional and stays on this device.|Group channels by topic and open just one group in Subscriptions. Keep tutorials separate from entertainment.|Switch between a quiet setup for studying and a full feed for evenings without changing each setting again.|Let YouTube switch profiles for you. Try a study profile on weekdays and a relaxed one after school.|Choose colours that are easier on your eyes. Preview the changes before they appear on YouTube.|Save a moment or dim the page without opening the extension. Pick a different key for each action.|Set a time goal and get a gentle reminder when you reach it. You can keep watching.|Compare your viewing habits in a spreadsheet. Choose the dates and save a copy on this device.|Example|No schedules yet|Current profile|Add schedule|Resume schedule|More help|Choose at least one day and two different times.|Choose another key. Each shortcut needs its own key.|Choose lighter text or a darker background so both text and links are easy to read.|Start a YouTube video first. If it’s already open, reload the tab.|Custom delay in minutes|Import backup|Preview|Save your recovery code somewhere private. You’ll need it to restore Pro on another device.|Available after setup|All|Light or dark mode
zh-CN|了解何时观看最多、常看哪些频道。可选择在本机统计。|按主题整理频道，在订阅页只看一组。|一键切换学习和娱乐模式，无需反复更改设置。|按时间自动切换，例如工作日使用学习配置。|预览更舒适的 YouTube 配色。|用不同按键添加书签或调暗页面。|达到观看目标时提醒你，仍可继续观看。|选择日期，把观看记录保存到本机表格。|示例|尚无计划|当前配置|添加计划|恢复计划|更多帮助|请至少选一天，并设置不同的开始和结束时间。|每个操作请选择不同的键。|请增大文字和背景的色差。|请先播放 YouTube 视频，必要时刷新页面。|自定义分钟数|导入备份|预览|请妥善保管恢复码，以便在其他设备恢复 Pro。|设置后可用|全部|浅色或深色模式
zh-TW|查看最常觀看的時段和頻道。可選擇在本機統計。|依主題整理頻道，在訂閱頁只看一組。|一鍵切換學習和娛樂模式，無需反覆更改設定。|定時自動切換，例如平日使用學習設定檔。|預覽更舒適的 YouTube 配色。|用不同按鍵加入書籤或調暗頁面。|達到觀看目標時提醒你，仍可繼續觀看。|選擇日期，將觀看紀錄存成本機試算表。|範例|尚無排程|目前設定檔|新增排程|恢復排程|更多說明|請至少選一天，並設定不同的開始和結束時間。|每個動作請選不同按鍵。|請加大文字與背景的色差。|請先播放 YouTube 影片，必要時重新整理。|自訂分鐘數|匯入備份|預覽|請妥善保管復原碼，以便在其他裝置恢復 Pro。|設定後可用|全部|淺色或深色模式
ja|よく見る時間帯とチャンネルを確認できます。記録は任意で端末内に保存されます。|チャンネルを話題別に整理し、登録チャンネルで一組だけ表示できます。|勉強用と娯楽用の設定をワンクリックで切り替えられます。|平日は勉強用にするなど、時間に合わせて自動で切り替えます。|見やすい配色を適用前に確認できます。|別々のキーでブックマークの追加や画面の減光ができます。|目標時間になるとお知らせします。そのまま視聴もできます。|期間を選び、視聴データを端末に保存して表計算で比較できます。|例|スケジュールはまだありません|使用中|予定を追加|自動切替を再開|詳しい使い方|曜日を選び、開始と終了を別の時刻にしてください。|操作ごとに異なるキーを選んでください。|文字と背景の明暗の差を大きくしてください。|YouTube 動画を再生してください。必要なら再読み込みしてください。|時間を指定（分）|バックアップを読み込む|プレビュー|他の端末で Pro を復元できるよう、復元コードを安全に保管してください。|設定後に利用可能|すべて|ライト／ダーク
ko|자주 보는 시간대와 채널을 확인하세요. 기록은 선택 사항이며 이 기기에 저장됩니다.|채널을 주제별로 묶고 구독 페이지에서 한 그룹만 보세요.|공부할 때와 쉴 때 설정을 한 번에 바꾸세요.|평일에는 공부용 프로필로 자동 전환하세요.|눈이 편한 색을 적용하기 전에 미리 보세요.|서로 다른 키로 북마크를 추가하거나 화면을 어둡게 하세요.|목표 시간에 알림을 받고 계속 시청할 수 있어요.|기간을 선택하고 시청 기록을 기기에 저장해 표로 비교하세요.|예시|아직 일정이 없습니다|현재 프로필|일정 추가|일정 재개|자세히|요일을 선택하고 시작과 종료 시간을 다르게 설정하세요.|동작마다 다른 키를 선택하세요.|글자와 배경의 밝기 차이를 키우세요.|먼저 YouTube 동영상을 재생하세요. 필요하면 새로고침하세요.|직접 입력(분)|백업 가져오기|미리보기|다른 기기에서 Pro를 복원하려면 복구 코드를 안전하게 보관하세요.|설정 후 이용 가능|전체|라이트 또는 다크 모드
es-419|Descubre a qué horas ves más videos y en qué canales. El registro es opcional y local.|Agrupa canales por tema y muestra solo un grupo en Suscripciones.|Cambia entre estudio y ocio sin volver a configurar todo.|Activa automáticamente tu perfil de estudio entre semana.|Prueba colores más cómodos antes de aplicarlos.|Guarda momentos o atenúa la página con teclas distintas.|Recibe un aviso al llegar a tu meta. Puedes seguir viendo videos.|Elige las fechas y guarda tus datos en el dispositivo para compararlos en una hoja de cálculo.|Ejemplo|Todavía no hay horarios|Perfil activo|Añadir horario|Reanudar horario|Más ayuda|Elige al menos un día y dos horas distintas.|Usa una tecla distinta para cada acción.|Aumenta el contraste entre el texto y el fondo.|Reproduce un video en YouTube. Si ya está abierto, recarga la página.|Tiempo en minutos|Importar copia|Vista previa|Guarda el código en privado para recuperar Pro en otro dispositivo.|Disponible tras la configuración|Todo|Modo claro u oscuro
pt-BR|Veja os horários e canais que mais assiste. O registro é opcional e local.|Agrupe canais por tema e veja só um grupo nas inscrições.|Alterne entre estudo e lazer sem refazer os ajustes.|Ative o perfil de estudo automaticamente nos dias úteis.|Teste cores mais confortáveis antes de aplicar.|Use teclas diferentes para marcar momentos ou escurecer a página.|Receba um aviso ao atingir sua meta. Você pode continuar assistindo.|Escolha as datas e salve os dados no dispositivo para comparar em uma planilha.|Exemplo|Nenhum horário definido|Perfil ativo|Adicionar horário|Retomar agenda|Mais ajuda|Escolha um dia e dois horários diferentes.|Use uma tecla diferente para cada ação.|Aumente o contraste entre texto e fundo.|Reproduza um vídeo no YouTube. Se já estiver aberto, recarregue a página.|Tempo em minutos|Importar cópia|Prévia|Guarde o código em segurança para restaurar o Pro em outro dispositivo.|Disponível após configurar|Tudo|Modo claro ou escuro
ru|Узнайте, когда и какие каналы вы смотрите чаще. Запись по желанию, на этом устройстве.|Объединяйте каналы по темам и выбирайте одну группу в подписках.|Переключайтесь между учёбой и отдыхом без повторной настройки.|Включайте учебный профиль автоматически по будням.|Примерьте комфортные цвета перед применением.|Назначьте разные клавиши для закладок и затемнения страницы.|Получите напоминание при достижении цели. Просмотр можно продолжить.|Выберите даты и сохраните данные на устройстве для сравнения в таблице.|Пример|Расписание пока пусто|Активный профиль|Добавить расписание|Возобновить расписание|Подробнее|Выберите день и два разных времени.|Для каждого действия нужна отдельная клавиша.|Увеличьте контраст текста и фона.|Запустите видео на YouTube. При необходимости обновите страницу.|Задержка в минутах|Импорт копии|Предпросмотр|Храните код в тайне для восстановления Pro на другом устройстве.|После настройки|Все|Светлая или тёмная тема
de|Sieh, wann und welche Kanäle du am häufigsten anschaust. Die Erfassung ist freiwillig und lokal.|Ordne Kanäle nach Themen und zeige in deinen Abos nur eine Gruppe an.|Wechsle zwischen Lernen und Freizeit, ohne alles neu einzustellen.|Aktiviere dein Lernprofil werktags automatisch.|Teste angenehmere Farben vor dem Anwenden.|Speichere Momente oder dimme die Seite mit eigenen Tasten.|Lass dich beim Erreichen deines Ziels erinnern. Du kannst weiterschauen.|Wähle einen Zeitraum und speichere deine Daten lokal für den Vergleich in einer Tabelle.|Beispiel|Noch keine Zeitpläne|Aktives Profil|Zeitplan hinzufügen|Zeitplan fortsetzen|Mehr erfahren|Wähle einen Tag und zwei verschiedene Uhrzeiten.|Wähle für jede Aktion eine andere Taste.|Erhöhe den Kontrast zwischen Text und Hintergrund.|Starte ein YouTube-Video. Lade bei Bedarf die Seite neu.|Wartezeit in Minuten|Sicherung importieren|Vorschau|Bewahre den Code sicher auf, um Pro auf einem anderen Gerät wiederherzustellen.|Nach Einrichtung verfügbar|Alle|Heller oder dunkler Modus
fr|Découvrez à quelles heures et sur quelles chaînes vous passez le plus de temps. Le suivi est facultatif et local.|Classez vos chaînes par thème pour afficher un seul groupe dans vos abonnements.|Passez des études aux loisirs sans refaire vos réglages.|Activez automatiquement votre profil d’étude en semaine.|Essayez des couleurs plus reposantes avant de les appliquer.|Utilisez des touches distinctes pour marquer un moment ou assombrir la page.|Recevez un rappel à la limite choisie. Vous pouvez continuer à regarder.|Choisissez une période et enregistrez vos données sur cet appareil pour les comparer dans un tableur.|Exemple|Aucun créneau pour le moment|Profil actif|Ajouter un créneau|Reprendre le planning|En savoir plus|Choisissez un jour et deux heures différentes.|Choisissez une touche différente pour chaque action.|Augmentez le contraste entre le texte et le fond.|Lancez une vidéo YouTube. Si elle est déjà ouverte, actualisez la page.|Délai en minutes|Importer une sauvegarde|Aperçu|Gardez votre code confidentiel pour rétablir Pro sur un autre appareil.|Disponible après configuration|Tout|Mode clair ou sombre
it|Scopri quando guardi più video e su quali canali. Il monitoraggio è facoltativo e locale.|Raggruppa i canali per tema e mostra un solo gruppo nelle iscrizioni.|Passa dallo studio allo svago senza riconfigurare tutto.|Attiva automaticamente il profilo di studio nei giorni feriali.|Prova colori più riposanti prima di applicarli.|Assegna tasti diversi per salvare momenti o oscurare la pagina.|Ricevi un avviso al raggiungimento del limite. Puoi continuare a guardare.|Scegli le date e salva i dati sul dispositivo per confrontarli in un foglio di calcolo.|Esempio|Nessun orario impostato|Profilo attivo|Aggiungi orario|Riprendi orari|Altre informazioni|Scegli un giorno e due orari diversi.|Usa un tasto diverso per ogni azione.|Aumenta il contrasto tra testo e sfondo.|Avvia un video YouTube. Se è già aperto, ricarica la pagina.|Tempo in minuti|Importa copia|Anteprima|Conserva il codice in privato per ripristinare Pro su un altro dispositivo.|Disponibile dopo la configurazione|Tutto|Modalità chiara o scura
pl|Sprawdź, kiedy i które kanały oglądasz najczęściej. Zapis jest opcjonalny i lokalny.|Grupuj kanały tematycznie i wyświetlaj jedną grupę w subskrypcjach.|Przełączaj ustawienia nauki i rozrywki jednym kliknięciem.|Włączaj profil nauki automatycznie w dni robocze.|Wypróbuj wygodniejsze kolory przed zastosowaniem.|Przypisz różne klawisze do zakładek i przyciemniania strony.|Otrzymaj przypomnienie po osiągnięciu celu. Możesz oglądać dalej.|Wybierz daty i zapisz dane lokalnie do porównania w arkuszu.|Przykład|Brak harmonogramu|Aktywny profil|Dodaj harmonogram|Wznów harmonogram|Więcej informacji|Wybierz dzień i dwie różne godziny.|Wybierz inny klawisz dla każdej akcji.|Zwiększ kontrast tekstu i tła.|Odtwórz film na YouTube. W razie potrzeby odśwież stronę.|Czas w minutach|Importuj kopię|Podgląd|Zachowaj kod w bezpiecznym miejscu, aby przywrócić Pro na innym urządzeniu.|Dostępne po konfiguracji|Wszystko|Tryb jasny lub ciemny
tr|En çok hangi saatlerde hangi kanalları izlediğini gör. Kayıt isteğe bağlıdır ve cihazda tutulur.|Kanalları konuya göre grupla ve aboneliklerde tek grup göster.|Ayarları yeniden yapmadan ders ve eğlence arasında geçiş yap.|Ders profilini hafta içi otomatik olarak aç.|Uygulamadan önce göz yormayan renkleri dene.|Yer işareti eklemek ve sayfayı karartmak için farklı tuşlar seç.|Hedefine ulaştığında hatırlatma al. İzlemeye devam edebilirsin.|Tarihleri seç ve verileri tabloda karşılaştırmak için cihazına kaydet.|Örnek|Henüz program yok|Etkin profil|Program ekle|Programa dön|Daha fazla bilgi|Bir gün ve iki farklı saat seç.|Her işlem için farklı bir tuş seç.|Yazı ve arka plan arasındaki kontrastı artır.|YouTube videosu başlat. Gerekirse sayfayı yenile.|Dakika cinsinden süre|Yedeği içe aktar|Önizleme|Pro’yu başka bir cihazda geri yüklemek için kodu gizli tut.|Kurulumdan sonra kullanılabilir|Tümü|Açık veya koyu mod
uk|Дізнайтеся, коли та які канали ви дивитеся найчастіше. Запис за бажанням на цьому пристрої.|Групуйте канали за темами й показуйте одну групу в підписках.|Перемикайтеся між навчанням і відпочинком без повторних налаштувань.|Автоматично вмикайте навчальний профіль у будні.|Спробуйте зручні кольори перед застосуванням.|Виберіть різні клавіші для закладок і затемнення сторінки.|Отримайте нагадування після досягнення мети й дивіться далі.|Виберіть дати й збережіть дані на пристрої для порівняння в таблиці.|Приклад|Розкладів ще немає|Активний профіль|Додати розклад|Відновити розклад|Докладніше|Виберіть день і два різні часи.|Для кожної дії виберіть окрему клавішу.|Збільште контраст тексту й тла.|Запустіть відео YouTube. За потреби оновіть сторінку.|Час у хвилинах|Імпортувати копію|Попередній перегляд|Зберігайте код у таємниці для відновлення Pro на іншому пристрої.|Доступно після налаштування|Усе|Світлий або темний режим
th|ดูช่วงเวลาและช่องที่คุณดูมากที่สุด เลือกบันทึกข้อมูลไว้ในเครื่องได้|จัดช่องตามหัวข้อแล้วดูเฉพาะกลุ่มในหน้าการติดตาม|สลับระหว่างเรียนและพักผ่อนโดยไม่ต้องตั้งค่าใหม่|เปิดโปรไฟล์สำหรับเรียนอัตโนมัติในวันธรรมดา|ลองสีที่สบายตาก่อนใช้|เลือกปุ่มต่างกันเพื่อบันทึกช่วงเวลาหรือหรี่หน้าจอ|รับการเตือนเมื่อถึงเป้าหมายและเลือกดูต่อได้|เลือกวันที่แล้วบันทึกข้อมูลลงเครื่องเพื่อเปรียบเทียบในตาราง|ตัวอย่าง|ยังไม่มีตารางเวลา|โปรไฟล์ที่ใช้|เพิ่มตารางเวลา|กลับไปใช้ตารางเวลา|เพิ่มเติม|เลือกวันและเวลาเริ่มและจบที่ต่างกัน|เลือกปุ่มต่างกันในแต่ละคำสั่ง|เพิ่มความต่างระหว่างสีข้อความและพื้นหลัง|เล่นวิดีโอ YouTube ก่อน ลองโหลดหน้าใหม่หากจำเป็น|ระบุจำนวนนาที|นำเข้าข้อมูลสำรอง|ดูตัวอย่าง|เก็บรหัสเป็นความลับเพื่อกู้คืน Pro บนอุปกรณ์อื่น|ใช้ได้หลังตั้งค่า|ทั้งหมด|โหมดสว่างหรือมืด
id|Lihat waktu dan channel yang paling sering Anda tonton. Pencatatan opsional di perangkat ini.|Kelompokkan channel menurut topik dan lihat satu grup di Subscription.|Beralih antara belajar dan hiburan tanpa mengatur ulang semuanya.|Aktifkan profil belajar otomatis pada hari kerja.|Coba warna yang nyaman sebelum menerapkannya.|Gunakan tombol berbeda untuk menandai momen atau meredupkan halaman.|Dapatkan pengingat saat target tercapai. Anda bisa terus menonton.|Pilih tanggal dan simpan data di perangkat untuk dibandingkan di lembar kerja.|Contoh|Belum ada jadwal|Profil aktif|Tambah jadwal|Lanjutkan jadwal|Pelajari lebih lanjut|Pilih hari dan dua waktu berbeda.|Pilih tombol berbeda untuk setiap tindakan.|Tingkatkan kontras teks dan latar.|Putar video YouTube. Muat ulang halaman jika perlu.|Waktu dalam menit|Impor cadangan|Pratinjau|Rahasiakan kode untuk memulihkan Pro di perangkat lain.|Tersedia setelah penyiapan|Semua|Mode terang atau gelap
vi|Xem thời điểm và kênh bạn xem nhiều nhất. Bạn có thể chọn lưu trên thiết bị.|Nhóm kênh theo chủ đề và chỉ xem một nhóm trong Kênh đăng ký.|Chuyển giữa học tập và giải trí mà không cần cài lại.|Tự động bật hồ sơ học tập vào các ngày trong tuần.|Thử màu dễ nhìn trước khi áp dụng.|Dùng các phím khác nhau để đánh dấu hoặc làm tối trang.|Nhận lời nhắc khi đạt mục tiêu. Bạn có thể xem tiếp.|Chọn ngày và lưu dữ liệu trên thiết bị để so sánh trong bảng tính.|Ví dụ|Chưa có lịch|Hồ sơ đang dùng|Thêm lịch|Tiếp tục lịch|Tìm hiểu thêm|Chọn một ngày và hai thời điểm khác nhau.|Mỗi thao tác cần một phím riêng.|Tăng độ tương phản giữa chữ và nền.|Phát video YouTube trước. Tải lại trang nếu cần.|Thời gian theo phút|Nhập bản sao lưu|Xem trước|Giữ bí mật mã để khôi phục Pro trên thiết bị khác.|Có sau khi thiết lập|Tất cả|Chế độ sáng hoặc tối
cs|Zjistěte, kdy a které kanály sledujete nejvíce. Záznam je volitelný a místní.|Seskupte kanály podle témat a zobrazte jen jednu skupinu v odběrech.|Přepínejte mezi studiem a zábavou bez opakovaného nastavování.|Ve všední dny automaticky aktivujte studijní profil.|Před použitím vyzkoušejte příjemnější barvy.|Zvolte různé klávesy pro záložky a ztlumení stránky.|Po dosažení cíle dostanete upozornění. Můžete sledovat dál.|Vyberte období a uložte data do zařízení pro porovnání v tabulce.|Příklad|Zatím žádný rozvrh|Aktivní profil|Přidat rozvrh|Obnovit rozvrh|Další informace|Vyberte den a dva různé časy.|Pro každou akci vyberte jinou klávesu.|Zvyšte kontrast mezi textem a pozadím.|Spusťte video na YouTube. Případně obnovte stránku.|Čas v minutách|Importovat zálohu|Náhled|Uložte kód bezpečně pro obnovení Pro na jiném zařízení.|Dostupné po nastavení|Vše|Světlý nebo tmavý režim
ar|اعرف متى تشاهد أكثر والقنوات المفضلة لديك. التسجيل اختياري على جهازك.|رتّب القنوات حسب الموضوع واعرض مجموعة واحدة في الاشتراكات.|بدّل بين الدراسة والترفيه دون إعادة ضبط الإعدادات.|فعّل ملف الدراسة تلقائيًا في أيام العمل.|جرّب ألوانًا مريحة للعين قبل تطبيقها.|اختر مفاتيح مختلفة لحفظ اللحظات أو تعتيم الصفحة.|احصل على تذكير عند بلوغ هدفك مع إمكانية مواصلة المشاهدة.|اختر التواريخ واحفظ البيانات على جهازك للمقارنة في جدول.|مثال|لا توجد جداول بعد|الملف النشط|إضافة جدول|استئناف الجدول|مزيد من المساعدة|اختر يومًا ووقتين مختلفين.|اختر مفتاحًا مختلفًا لكل إجراء.|زد التباين بين النص والخلفية.|شغّل فيديو على YouTube أولًا. أعد تحميل الصفحة عند الحاجة.|المدة بالدقائق|استيراد نسخة احتياطية|معاينة|احتفظ بالرمز سرًا لاستعادة Pro على جهاز آخر.|متاح بعد الإعداد|الكل|الوضع الفاتح أو الداكن
hu|Nézd meg, mikor és mely csatornákat nézed a legtöbbet. A helyi naplózás választható.|Csoportosítsd a csatornákat témánként, és nézz egy csoportot a feliratkozásokban.|Válts tanulás és szórakozás között újrabeállítás nélkül.|Hétköznap automatikusan induljon a tanulási profil.|Próbálj ki szemkímélő színeket alkalmazás előtt.|Külön billentyűkkel ments pillanatokat vagy sötétítsd el az oldalt.|A cél elérésekor emlékeztetőt kapsz. Folytathatod a videót.|Válassz időszakot és mentsd az adatokat helyben táblázatos összehasonlításhoz.|Példa|Még nincs ütemezés|Aktív profil|Ütemezés hozzáadása|Ütemezés folytatása|További súgó|Válassz napot és két különböző időpontot.|Minden művelethez más billentyűt válassz.|Növeld a szöveg és a háttér kontrasztját.|Indíts el egy YouTube-videót. Ha kell, töltsd újra az oldalt.|Idő percben|Biztonsági mentés importálása|Előnézet|Tartsd titokban a kódot a Pro másik eszközön való visszaállításához.|Beállítás után elérhető|Mind|Világos vagy sötét mód
ro|Vezi când și ce canale urmărești cel mai mult. Înregistrarea este opțională și locală.|Grupează canalele după subiect și vezi un singur grup în Abonamente.|Treci de la studiu la relaxare fără să refaci setările.|Activează automat profilul de studiu în zilele lucrătoare.|Încearcă culori mai odihnitoare înainte de aplicare.|Alege taste diferite pentru marcaje și estomparea paginii.|Primești un memento la atingerea obiectivului. Poți continua vizionarea.|Alege perioada și salvează datele pe dispozitiv pentru comparații într-un tabel.|Exemplu|Niciun program încă|Profil activ|Adaugă program|Reia programul|Mai multe detalii|Alege o zi și două ore diferite.|Alege o tastă diferită pentru fiecare acțiune.|Mărește contrastul între text și fundal.|Pornește un videoclip YouTube. Reîncarcă pagina dacă este nevoie.|Durată în minute|Importă copia|Previzualizare|Păstrează codul secret pentru a restabili Pro pe alt dispozitiv.|Disponibil după configurare|Tot|Mod luminos sau întunecat
el|Δες πότε και ποια κανάλια παρακολουθείς περισσότερο. Η τοπική καταγραφή είναι προαιρετική.|Οργάνωσε τα κανάλια ανά θέμα και δες μία ομάδα στις συνδρομές.|Άλλαξε μεταξύ μελέτης και ψυχαγωγίας χωρίς νέες ρυθμίσεις.|Ενεργοποίησε αυτόματα το προφίλ μελέτης τις καθημερινές.|Δοκίμασε ξεκούραστα χρώματα πριν από την εφαρμογή.|Διάλεξε διαφορετικά πλήκτρα για σελιδοδείκτες και συσκότιση.|Λάβε υπενθύμιση όταν φτάσεις τον στόχο σου. Μπορείς να συνεχίσεις.|Διάλεξε ημερομηνίες και αποθήκευσε τοπικά τα δεδομένα για σύγκριση σε φύλλο εργασίας.|Παράδειγμα|Δεν υπάρχουν προγράμματα|Ενεργό προφίλ|Προσθήκη προγράμματος|Συνέχιση προγράμματος|Περισσότερα|Διάλεξε ημέρα και δύο διαφορετικές ώρες.|Διάλεξε διαφορετικό πλήκτρο για κάθε ενέργεια.|Αύξησε την αντίθεση κειμένου και φόντου.|Ξεκίνα ένα βίντεο YouTube. Αν χρειάζεται, ανανέωσε τη σελίδα.|Χρόνος σε λεπτά|Εισαγωγή αντιγράφου|Προεπισκόπηση|Κράτησε τον κωδικό μυστικό για επαναφορά Pro σε άλλη συσκευή.|Διαθέσιμο μετά τη ρύθμιση|Όλα|Φωτεινή ή σκοτεινή λειτουργία
hi|देखें कि आप कब और किन चैनलों को सबसे ज़्यादा देखते हैं। रिकॉर्ड रखना वैकल्पिक है और इसी डिवाइस पर होता है।|चैनलों को विषय के अनुसार बाँटें और सदस्यताओं में एक समूह देखें।|बार-बार सेटिंग बदले बिना पढ़ाई और मनोरंजन के बीच स्विच करें।|काम के दिनों में पढ़ाई वाली प्रोफ़ाइल अपने आप चालू करें।|रंग लागू करने से पहले देखें कि आँखों को कैसे लगते हैं।|बुकमार्क और पेज की रोशनी कम करने के लिए अलग कुंजियाँ चुनें।|लक्ष्य पूरा होने पर रिमाइंडर पाएँ। आप देखना जारी रख सकते हैं।|तारीखें चुनें और तुलना के लिए डेटा अपने डिवाइस पर सहेजें।|उदाहरण|अभी कोई समय-सारणी नहीं है|सक्रिय प्रोफ़ाइल|समय जोड़ें|समय-सारणी फिर शुरू करें|और जानें|एक दिन और दो अलग समय चुनें।|हर काम के लिए अलग कुंजी चुनें।|टेक्स्ट और पृष्ठभूमि का कंट्रास्ट बढ़ाएँ।|पहले YouTube वीडियो चलाएँ। ज़रूरत हो तो पेज फिर लोड करें।|समय मिनट में|बैकअप इम्पोर्ट करें|पूर्वावलोकन|दूसरे डिवाइस पर Pro बहाल करने के लिए कोड को सुरक्षित रखें।|सेटअप के बाद उपलब्ध|सभी|लाइट या डार्क मोड`.split("\n")){
 const [code,...cells]=row.split("|")
 if(cells.length!==guideKeys.length)throw Error("Missing help in "+code)
 guides[code]=Object.fromEntries(guideKeys.map((k,i)=>[k,cells[i]]))
}
guides["es-ES"]={...guides["es-419"],openVideo:"Reproduce un vídeo en YouTube. Si ya está abierto, recarga la página."}
guides["pt-PT"]={...guides["pt-BR"],Folders:"Agrupe canais por tema e veja apenas um grupo nas subscrições.",preview:"Pré-visualização",protect:"Guarde o código em segurança para restaurar o Pro noutro dispositivo."}
const guide=k=>guides[locale()][k]
const benefit=guide
const english=()=>locale()==="en"
const phrase=(en,other)=>english()?en:other
const example=t=>guide("example")+" · "+t
const minutesText=n=>unit(n,"minute")
const actionName=a=>a==="prev"?phrase("Previous frame","−1 · "+tr("frames")):a==="next"?phrase("Next frame","+1 · "+tr("frames")):a==="bookmarks"?phrase("Save a bookmark",tr("bookmarks")):a==="shorts"?tr("hide")+" Shorts":tr(a)
const sampleTime="09:00 – 17:00"
const howTo=k=>!english()?({profiles:guide("createHelp"),schedule:word("profiles")+" → "+word("from")+" / "+word("to")+" → "+guide("add"),themes:guide("preview")+" → "+tr("save")+". "+guide("applyHelp"),keys:guide("keys")+" "+guide("applyHelp"),limits:tr("Time")+" → "+tr("stats")+" · "+guide("applyHelp"),export:word("from")+" → "+word("to")+" → "+tr("download")+" (CSV / JSON)"})[k]:({
 profiles:phrase("A profile remembers your favourite settings. Create one from your current setup, switch to it, then adjust the popup. Your changes are saved automatically.",guide(k)),
 schedule:phrase("Pick a profile, a start and end time, and the days it should start. Times follow your device’s local clock.",guide(k)),
 themes:phrase("Choose a colour below to update the preview. Save when you like the result. Reset removes your custom colours.",guide(k)),
 keys:phrase("Choose a letter or number for each action you want. Save your changes, then hold Alt and Shift while pressing that key on YouTube.",guide(k)),
 limits:phrase("Enter a daily or weekly goal in minutes. Choose how you’d like to be reminded. Leave a goal at 0 to turn it off.",guide(k)),
 export:phrase("Choose the first and last day to include. Download a spreadsheet file for comparisons or a detailed copy with hourly totals.",guide(k))
})[k]

const dayName=(day,style="short")=>new Date(2024,0,7+day).toLocaleDateString(locale(),{weekday:style})


for(const [code,supportText,privacy,diagnostics,deleteHelp,importHelp] of [
 [
  "en",
  "Report a bug, suggest a feature or get help with a purchase.",
  "The form opens in a new tab. Email is optional. Leave out payment details, recovery codes and private links.",
  "You can copy the app version, browser version and language into a bug report. Nothing is sent automatically.",
  "This permanently removes the selected items from this extension on this device. Your YouTube account won’t change.",
  "Choose your own 2.1.8 JSON backup. Only missing items are added. Existing settings stay as they are. Pause timers and purchases don’t transfer."
 ],
 [
  "zh-CN",
  "报告问题、建议功能或咨询购买。",
  "邮箱选填。请勿提供付款信息、恢复码或私人链接。",
  "可复制扩展和浏览器版本及语言，不会自动发送。",
  "将永久删除本机所选数据，不影响 YouTube 帐号。",
  "选择自己的 2.1.8 JSON 备份。仅添加缺失项，保留现有设置。"
 ],
 [
  "zh-TW",
  "回報問題、建議功能或詢問購買事宜。",
  "電子郵件選填。請勿提供付款資訊、復原碼或私人連結。",
  "可複製擴充功能和瀏覽器版本及語言，不會自動傳送。",
  "將永久刪除本機所選資料，不影響 YouTube 帳戶。",
  "選擇自己的 2.1.8 JSON 備份。只加入缺少的項目，保留現有設定。"
 ],
 [
  "ja",
  "不具合の報告、機能の提案、購入のご相談。",
  "メールは任意です。支払い情報、復元コード、非公開リンクは送らないでください。",
  "拡張機能とブラウザのバージョン、言語をコピーできます。自動送信はありません。",
  "この端末の選択したデータを完全に削除します。YouTube アカウントに影響はありません。",
  "自分の 2.1.8 JSON バックアップを選択してください。不足分だけ追加します。"
 ],
 [
  "ko",
  "오류 신고, 기능 제안 또는 구매 문의",
  "이메일은 선택 사항입니다. 결제 정보, 복구 코드, 비공개 링크를 보내지 마세요.",
  "확장 프로그램과 브라우저 버전, 언어를 복사할 수 있습니다. 자동 전송되지 않습니다.",
  "선택한 기기 내 데이터가 영구 삭제됩니다. YouTube 계정에는 영향이 없습니다.",
  "본인의 2.1.8 JSON 백업을 선택하세요. 없는 항목만 추가됩니다."
 ],
 [
  "es-419",
  "Reporta errores, sugiere funciones o pide ayuda con una compra.",
  "El correo es opcional. Omite datos de pago, códigos de recuperación y enlaces privados.",
  "Puedes copiar las versiones del navegador y la extensión y el idioma. No se envían automáticamente.",
  "Se borrarán para siempre los datos elegidos de este dispositivo. Tu cuenta de YouTube no cambia.",
  "Elige tu copia JSON de 2.1.8. Solo se añaden datos que faltan."
 ],
 [
  "pt-BR",
  "Relate erros, sugira funções ou peça ajuda com compras.",
  "O e-mail é opcional. Não envie dados de pagamento, códigos de recuperação nem links privados.",
  "Pode copiar as versões da extensão e do navegador e o idioma. Nada é enviado automaticamente.",
  "Os dados escolhidos serão apagados deste dispositivo para sempre. A conta do YouTube não muda.",
  "Escolha sua cópia JSON 2.1.8. Só são adicionados itens ausentes."
 ],
 [
  "ru",
  "Сообщите об ошибке, предложите функцию или задайте вопрос о покупке.",
  "Почта по желанию. Не отправляйте платёжные данные, коды и личные ссылки.",
  "Можно скопировать версии расширения и браузера и язык. Автоматической отправки нет.",
  "Выбранные данные на устройстве удалятся навсегда. Аккаунт YouTube не изменится.",
  "Выберите свою копию JSON 2.1.8. Добавятся только недостающие данные."
 ],
 [
  "de",
  "Melde Fehler, schlage Funktionen vor oder frage zu einem Kauf.",
  "E-Mail ist freiwillig. Keine Zahlungsdaten, Wiederherstellungscodes oder privaten Links senden.",
  "Du kannst Versionen von Browser und Erweiterung sowie die Sprache kopieren. Nichts wird automatisch gesendet.",
  "Die gewählten Daten auf diesem Gerät werden endgültig gelöscht. Dein YouTube-Konto bleibt unverändert.",
  "Wähle deine JSON-Sicherung aus 2.1.8. Nur fehlende Daten werden ergänzt."
 ],
 [
  "fr",
  "Signalez un problème, proposez une fonction ou demandez de l’aide pour un achat.",
  "Courriel facultatif. Ne joignez ni données bancaires, ni codes, ni liens privés.",
  "Vous pouvez copier les versions de l’extension et du navigateur et la langue. Aucun envoi automatique.",
  "Les données choisies seront définitivement effacées de cet appareil. Votre compte YouTube reste intact.",
  "Choisissez votre sauvegarde JSON 2.1.8. Seuls les éléments manquants seront ajoutés."
 ],
 [
  "it",
  "Segnala errori, suggerisci funzioni o chiedi assistenza per un acquisto.",
  "Email facoltativa. Non inviare dati di pagamento, codici o link privati.",
  "Puoi copiare le versioni di estensione e browser e la lingua. Nessun invio automatico.",
  "I dati scelti sul dispositivo saranno eliminati definitivamente. Il tuo account YouTube non cambia.",
  "Scegli la tua copia JSON 2.1.8. Verranno aggiunti solo gli elementi mancanti."
 ],
 [
  "pl",
  "Zgłoś błąd, zaproponuj funkcję lub poproś o pomoc w zakupie.",
  "E-mail jest opcjonalny. Nie podawaj danych płatności, kodów ani prywatnych linków.",
  "Możesz skopiować wersje rozszerzenia i przeglądarki oraz język. Nic nie jest wysyłane automatycznie.",
  "Wybrane dane z urządzenia zostaną trwale usunięte. Konto YouTube pozostanie bez zmian.",
  "Wybierz własną kopię JSON 2.1.8. Dodane zostaną tylko brakujące dane."
 ],
 [
  "tr",
  "Hata bildir, özellik öner veya satın alma yardımı al.",
  "E-posta isteğe bağlıdır. Ödeme bilgisi, kod veya özel bağlantı gönderme.",
  "Eklenti ve tarayıcı sürümlerini ve dili kopyalayabilirsin. Otomatik gönderilmez.",
  "Seçili veriler cihazdan kalıcı olarak silinir. YouTube hesabın değişmez.",
  "Kendi 2.1.8 JSON yedeğini seç. Yalnızca eksik öğeler eklenir."
 ],
 [
  "uk",
  "Повідомте про помилку, запропонуйте функцію чи запитайте про покупку.",
  "Пошта за бажанням. Не надсилайте платіжні дані, коди чи приватні посилання.",
  "Можна скопіювати версії розширення й браузера та мову. Автоматичного надсилання немає.",
  "Вибрані дані на пристрої буде видалено назавжди. Обліковий запис YouTube не зміниться.",
  "Виберіть власну копію JSON 2.1.8. Додадуться лише відсутні дані."
 ],
 [
  "th",
  "แจ้งปัญหา เสนอฟีเจอร์ หรือขอความช่วยเหลือเรื่องการซื้อ",
  "ไม่จำเป็นต้องใส่อีเมล อย่าส่งข้อมูลชำระเงิน รหัส หรือลิงก์ส่วนตัว",
  "คัดลอกเวอร์ชันส่วนขยาย เบราว์เซอร์ และภาษาได้ ไม่มีการส่งอัตโนมัติ",
  "ข้อมูลที่เลือกในเครื่องจะถูกลบถาวร บัญชี YouTube ไม่เปลี่ยนแปลง",
  "เลือกไฟล์สำรอง JSON 2.1.8 ของคุณ จะเพิ่มเฉพาะรายการที่ขาด"
 ],
 [
  "id",
  "Laporkan masalah, usulkan fitur, atau minta bantuan pembelian.",
  "Email opsional. Jangan sertakan data pembayaran, kode pemulihan, atau tautan pribadi.",
  "Anda bisa menyalin versi ekstensi, browser dan bahasa. Tidak ada pengiriman otomatis.",
  "Data terpilih di perangkat dihapus permanen. Akun YouTube tidak berubah.",
  "Pilih cadangan JSON 2.1.8 Anda. Hanya data yang belum ada yang ditambahkan."
 ],
 [
  "vi",
  "Báo lỗi, đề xuất tính năng hoặc hỏi về giao dịch.",
  "Email không bắt buộc. Đừng gửi thông tin thanh toán, mã hay liên kết riêng tư.",
  "Bạn có thể sao chép phiên bản tiện ích, trình duyệt và ngôn ngữ. Không tự động gửi.",
  "Dữ liệu đã chọn trên thiết bị sẽ bị xóa vĩnh viễn. Tài khoản YouTube không đổi.",
  "Chọn bản sao JSON 2.1.8 của bạn. Chỉ bổ sung mục còn thiếu."
 ],
 [
  "cs",
  "Nahlaste chybu, navrhněte funkci nebo požádejte o pomoc s nákupem.",
  "E-mail je volitelný. Neposílejte platební údaje, kódy ani soukromé odkazy.",
  "Můžete kopírovat verze rozšíření a prohlížeče a jazyk. Nic se neodesílá automaticky.",
  "Vybraná data v zařízení budou trvale smazána. Účet YouTube se nezmění.",
  "Vyberte svou zálohu JSON 2.1.8. Doplní se jen chybějící údaje."
 ],
 [
  "ar",
  "أبلغ عن مشكلة أو اقترح ميزة أو اطلب مساعدة بشأن الشراء.",
  "البريد اختياري. لا ترسل بيانات الدفع أو الرموز أو الروابط الخاصة.",
  "يمكن نسخ إصدار الإضافة والمتصفح واللغة. لا يُرسل شيء تلقائيًا.",
  "ستُحذف البيانات المحددة من هذا الجهاز نهائيًا. لن يتغير حساب YouTube.",
  "اختر نسختك الاحتياطية JSON 2.1.8. ستُضاف العناصر الناقصة فقط."
 ],
 [
  "hu",
  "Jelents hibát, javasolj funkciót vagy kérj segítséget a vásárláshoz.",
  "Az e-mail opcionális. Ne küldj fizetési adatokat, kódokat vagy privát linkeket.",
  "Másolhatod a bővítmény és a böngésző verzióját és a nyelvet. Nincs automatikus küldés.",
  "A kijelölt adatok végleg törlődnek az eszközről. A YouTube-fiók változatlan marad.",
  "Válaszd ki a saját 2.1.8 JSON mentésed. Csak a hiányzó elemek kerülnek be."
 ],
 [
  "ro",
  "Raportează erori, propune funcții sau cere ajutor la cumpărare.",
  "E-mailul este opțional. Nu trimite date de plată, coduri sau linkuri private.",
  "Poți copia versiunile extensiei și browserului și limba. Nimic nu se trimite automat.",
  "Datele alese de pe dispozitiv vor fi șterse definitiv. Contul YouTube nu se schimbă.",
  "Alege copia ta JSON 2.1.8. Se adaugă doar datele lipsă."
 ],
 [
  "el",
  "Ανάφερε σφάλματα, πρότεινε λειτουργίες ή ζήτησε βοήθεια για αγορά.",
  "Το email είναι προαιρετικό. Μη στέλνεις στοιχεία πληρωμής, κωδικούς ή ιδιωτικούς συνδέσμους.",
  "Μπορείς να αντιγράψεις εκδόσεις επέκτασης και προγράμματος περιήγησης και γλώσσα. Δεν αποστέλλονται αυτόματα.",
  "Τα επιλεγμένα δεδομένα στη συσκευή θα διαγραφούν οριστικά. Ο λογαριασμός YouTube δεν αλλάζει.",
  "Επίλεξε το δικό σου αντίγραφο JSON 2.1.8. Προστίθενται μόνο όσα λείπουν."
 ],
 [
  "hi",
  "समस्या बताएँ, सुविधा सुझाएँ या खरीद में मदद लें।",
  "ईमेल वैकल्पिक है। भुगतान की जानकारी, कोड या निजी लिंक न भेजें।",
  "एक्सटेंशन और ब्राउज़र का संस्करण और भाषा कॉपी कर सकते हैं। कुछ भी अपने आप नहीं भेजा जाता।",
  "चुना डेटा इस डिवाइस से हमेशा के लिए मिट जाएगा। YouTube खाते पर असर नहीं पड़ेगा।",
  "अपना 2.1.8 JSON बैकअप चुनें। केवल छूटी हुई चीज़ें जोड़ी जाएँगी।"
 ]
])Object.assign(guides[code],{supportText,privacy,diagnostics,deleteHelp,importHelp})
for(const [code,base] of [["es-ES","es-419"],["pt-PT","pt-BR"]])guides[code]={...guides[base],...guides[code]}

for(const [code,createHelp,night,applyHelp,privacyTitle,terms,sale,refund,noKeys,noLimits] of [
 [
  "en",
  "New profiles copy your current settings. Switch to a profile to edit it.",
  "If times overlap, the latest start wins. You can also schedule past midnight.",
  "Save your changes to use them on YouTube.",
  "Privacy",
  "Terms of service",
  "Terms of sale",
  "Refunds",
  "No shortcuts yet",
  "No viewing limits yet"
 ],
 [
  "zh-CN",
  "新配置会复制当前设置。切换后即可编辑。",
  "可跨午夜。时间重叠时，以最晚开始的计划为准。",
  "保存后即可在 YouTube 使用。",
  "隐私",
  "服务条款",
  "销售条款",
  "退款",
  "尚无快捷键",
  "尚未设置观看限制"
 ],
 [
  "zh-TW",
  "新設定檔會複製目前設定。切換後即可編輯。",
  "可跨午夜。若時段重疊，以最晚開始的排程為準。",
  "儲存後即可在 YouTube 使用。",
  "隱私權",
  "服務條款",
  "銷售條款",
  "退款",
  "尚無快速鍵",
  "尚未設定觀看限制"
 ],
 [
  "ja",
  "新規作成すると今の設定がコピーされます。切り替えて編集してください。",
  "日をまたげます。重なる場合は開始が遅い予定が優先されます。",
  "保存すると YouTube に反映されます。",
  "プライバシー",
  "利用規約",
  "販売条件",
  "返金",
  "ショートカット未設定",
  "視聴制限なし"
 ],
 [
  "ko",
  "새 프로필에 현재 설정이 복사됩니다. 전환한 후 편집하세요.",
  "자정을 넘길 수 있습니다. 겹치면 더 늦게 시작한 일정이 우선입니다.",
  "저장하면 YouTube에 적용됩니다.",
  "개인정보",
  "이용약관",
  "판매 조건",
  "환불",
  "단축키 미설정",
  "시청 제한 없음"
 ],
 [
  "es-419",
  "El nuevo perfil copia tus ajustes. Cambia al perfil para editarlo.",
  "Puede terminar al día siguiente. Si se solapan, se usa el que empezó más tarde.",
  "Guarda los cambios para usarlos en YouTube.",
  "Privacidad",
  "Condiciones de uso",
  "Condiciones de venta",
  "Reembolsos",
  "Sin atajos",
  "Sin límites"
 ],
 [
  "pt-BR",
  "O novo perfil copia os ajustes atuais. Mude para ele para editar.",
  "Pode terminar no dia seguinte. Em caso de sobreposição, vale o que começou mais tarde.",
  "Salve para aplicar no YouTube.",
  "Privacidade",
  "Termos de uso",
  "Termos de venda",
  "Reembolsos",
  "Sem atalhos",
  "Sem limites"
 ],
 [
  "ru",
  "Новый профиль копирует текущие настройки. Переключитесь на него для редактирования.",
  "Можно закончить после полуночи. При совпадении действует более позднее начало.",
  "Сохраните изменения для применения на YouTube.",
  "Конфиденциальность",
  "Условия использования",
  "Условия продажи",
  "Возвраты",
  "Нет сочетаний клавиш",
  "Лимитов пока нет"
 ],
 [
  "de",
  "Ein neues Profil kopiert deine Einstellungen. Wechsle zum Bearbeiten dorthin.",
  "Über Mitternacht möglich. Bei Überschneidungen gilt der spätere Start.",
  "Speichere die Änderungen für YouTube.",
  "Datenschutz",
  "Nutzungsbedingungen",
  "Kaufbedingungen",
  "Erstattungen",
  "Keine Tastenkürzel",
  "Keine Limits"
 ],
 [
  "fr",
  "Le nouveau profil copie vos réglages. Activez-le pour le modifier.",
  "Un créneau peut passer minuit. En cas de chevauchement, le dernier commencé prime.",
  "Enregistrez pour appliquer les changements sur YouTube.",
  "Confidentialité",
  "Conditions d’utilisation",
  "Conditions de vente",
  "Remboursements",
  "Aucun raccourci",
  "Aucune limite"
 ],
 [
  "it",
  "Il nuovo profilo copia le impostazioni attuali. Attivalo per modificarlo.",
  "Puoi superare la mezzanotte. Se gli orari si sovrappongono, prevale quello iniziato più tardi.",
  "Salva per applicare su YouTube.",
  "Privacy",
  "Condizioni d’uso",
  "Condizioni di vendita",
  "Rimborsi",
  "Nessuna scorciatoia",
  "Nessun limite"
 ],
 [
  "pl",
  "Nowy profil kopiuje ustawienia. Przełącz się na niego, aby go edytować.",
  "Można przekroczyć północ. Przy nakładaniu się godzin wygrywa późniejszy początek.",
  "Zapisz zmiany, aby zastosować je na YouTube.",
  "Prywatność",
  "Warunki korzystania",
  "Warunki sprzedaży",
  "Zwroty",
  "Brak skrótów",
  "Brak limitów"
 ],
 [
  "tr",
  "Yeni profil mevcut ayarları kopyalar. Düzenlemek için profile geç.",
  "Gece yarısını geçebilir. Çakışırsa daha geç başlayan geçerlidir.",
  "YouTube’da uygulamak için kaydet.",
  "Gizlilik",
  "Kullanım şartları",
  "Satış şartları",
  "İadeler",
  "Kısayol yok",
  "Sınır yok"
 ],
 [
  "uk",
  "Новий профіль копіює налаштування. Перейдіть до нього для редагування.",
  "Можна перейти за північ. У разі збігу діє пізніший початок.",
  "Збережіть зміни для YouTube.",
  "Конфіденційність",
  "Умови використання",
  "Умови продажу",
  "Повернення",
  "Немає комбінацій",
  "Немає лімітів"
 ],
 [
  "th",
  "โปรไฟล์ใหม่คัดลอกการตั้งค่าปัจจุบัน สลับไปที่โปรไฟล์นั้นเพื่อแก้ไข",
  "ข้ามเที่ยงคืนได้ หากเวลาทับกันจะใช้รายการที่เริ่มทีหลัง",
  "บันทึกเพื่อใช้ใน YouTube",
  "ความเป็นส่วนตัว",
  "ข้อกำหนดการใช้",
  "เงื่อนไขการขาย",
  "คืนเงิน",
  "ยังไม่มีทางลัด",
  "ยังไม่มีขีดจำกัด"
 ],
 [
  "id",
  "Profil baru menyalin setelan saat ini. Beralih untuk mengeditnya.",
  "Bisa melewati tengah malam. Jika bertumpuk, yang mulai paling akhir berlaku.",
  "Simpan untuk menerapkan di YouTube.",
  "Privasi",
  "Ketentuan layanan",
  "Ketentuan penjualan",
  "Pengembalian dana",
  "Belum ada pintasan",
  "Belum ada batas"
 ],
 [
  "vi",
  "Hồ sơ mới sao chép cài đặt hiện tại. Chuyển sang hồ sơ đó để sửa.",
  "Có thể qua nửa đêm. Nếu trùng nhau, lịch bắt đầu muộn hơn được ưu tiên.",
  "Lưu để áp dụng trên YouTube.",
  "Quyền riêng tư",
  "Điều khoản sử dụng",
  "Điều kiện bán",
  "Hoàn tiền",
  "Chưa có phím tắt",
  "Chưa có giới hạn"
 ],
 [
  "cs",
  "Nový profil zkopíruje aktuální nastavení. Přepněte na něj pro úpravy.",
  "Lze přejít přes půlnoc. Při překrytí platí pozdější začátek.",
  "Uložením použijete změny na YouTube.",
  "Soukromí",
  "Podmínky služby",
  "Prodejní podmínky",
  "Vrácení peněz",
  "Žádné zkratky",
  "Žádné limity"
 ],
 [
  "ar",
  "ينسخ الملف الجديد إعداداتك الحالية. بدّل إليه لتعديله.",
  "يمكن تجاوز منتصف الليل. عند التداخل تسري الفترة التي بدأت لاحقًا.",
  "احفظ التغييرات لتطبيقها على YouTube.",
  "الخصوصية",
  "شروط الخدمة",
  "شروط البيع",
  "استرداد الأموال",
  "لا اختصارات بعد",
  "لا حدود بعد"
 ],
 [
  "hu",
  "Az új profil átveszi a beállításokat. Szerkesztéshez válts rá.",
  "Éjfélen is átnyúlhat. Átfedésnél a később induló érvényes.",
  "Mentsd a változásokat a YouTube-hoz.",
  "Adatvédelem",
  "Felhasználási feltételek",
  "Vásárlási feltételek",
  "Visszatérítés",
  "Nincsenek gyorsbillentyűk",
  "Nincsenek korlátok"
 ],
 [
  "ro",
  "Profilul nou copiază setările curente. Activează-l pentru a-l edita.",
  "Poate trece de miezul nopții. La suprapunere se aplică cel început mai târziu.",
  "Salvează pentru a aplica pe YouTube.",
  "Confidențialitate",
  "Termeni de utilizare",
  "Condiții de vânzare",
  "Rambursări",
  "Nicio scurtătură",
  "Nicio limită"
 ],
 [
  "el",
  "Το νέο προφίλ αντιγράφει τις ρυθμίσεις. Επίλεξέ το για αλλαγές.",
  "Μπορεί να περάσει τα μεσάνυχτα. Σε επικάλυψη ισχύει το πιο πρόσφατο ξεκίνημα.",
  "Αποθήκευσε για εφαρμογή στο YouTube.",
  "Απόρρητο",
  "Όροι χρήσης",
  "Όροι πώλησης",
  "Επιστροφές",
  "Χωρίς συντομεύσεις",
  "Χωρίς όρια"
 ],
 [
  "hi",
  "नई प्रोफ़ाइल मौजूदा सेटिंग कॉपी करती है। बदलाव के लिए उस पर स्विच करें।",
  "समय आधी रात पार कर सकता है। टकराव में बाद में शुरू होने वाला लागू होगा।",
  "YouTube पर लागू करने के लिए सेव करें।",
  "निजता",
  "सेवा की शर्तें",
  "बिक्री की शर्तें",
  "रिफ़ंड",
  "अभी कोई शॉर्टकट नहीं",
  "अभी कोई सीमा नहीं"
 ]
])Object.assign(guides[code],{createHelp,night,applyHelp,privacyTitle,terms,sale,refund,noKeys,noLimits})
for(const [code,base] of [["es-ES","es-419"],["pt-PT","pt-BR"]])guides[code]={...guides[base],...guides[code]}

;
const currentId=()=>new URL(location.href).searchParams.get("v");
const movie=()=>document.querySelector("#movie_player video.html5-main-video");
const ad=()=>document.querySelector("#movie_player.ad-showing,#movie_player.ad-interrupting");
;
async function viewThumbnail(id,download=false){
 const tab=download?{document:{body:{}},location:{href:"about:blank"}}:window.open("about:blank","_blank");
 if(!tab){toast("Allow pop-ups to view the thumbnail");return}
 tab.opener=null;
 tab.document.title=tr("thumb");
 tab.document.body.textContent=tr("thumb")+" …";
 for(const size of ["maxresdefault","sddefault","hqdefault","mqdefault"]){
  if(tab.closed)return;
  const src="https://i.ytimg.com/vi/"+id+"/"+size+".jpg";
  const ok=await new Promise(resolve=>{
   const img=new Image();
   const timeout=setTimeout(()=>resolve(false),6000);
   img.onload=()=>{clearTimeout(timeout);resolve(img.naturalWidth>=320)};
   img.onerror=()=>{clearTimeout(timeout);resolve(false)};
   img.src=src;
  });
  if(tab.closed||tab.location.href!=="about:blank")return;
  if(ok){if(download){const n=await chrome.runtime.sendMessage({type:"image",size,id});toast(n==null?"Download failed":"Thumbnail download started")}else tab.location.replace(src);return}
 }
 if(download)toast("Thumbnail unavailable");tab.document.body.textContent=dialogText[locale()]?.split("|")[4]||"No thumbnail was available. Try again later.";
}

const cards="ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer,ytd-playlist-video-renderer,yt-lockup-view-model,ytd-playlist-panel-video-renderer";
const menus="ytd-menu-popup-renderer,yt-list-view-model,[role=menu],tp-yt-paper-listbox";
const videoRoots=cards+",ytd-reel-item-renderer,ytd-reel-video-renderer,ytm-shorts-lockup-view-model,ytm-shorts-lockup-view-model-v2,ytd-shorts-lockup-view-model,ytd-playlist-panel-video-wrapper-renderer,ytd-video-preview,ytd-channel-video-player-renderer";
const popups="ytd-popup-container,yt-sheet-view-model,yt-contextual-sheet-layout,yt-dropdown-view-model,tp-yt-iron-dropdown,yt-anchored-panel-view-model,yt-popup-container";
const rows="ytd-menu-service-item-renderer,ytd-menu-navigation-item-renderer,yt-list-item-view-model,[role=menuitem]";
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\u064b-\u065f\u0307]/g,"").replace(/[\s.…"'‘’“”«»„「」『』《》〈〉【】]/gu,"");

const keys=new Map(Object.entries(stock).map(([k,v])=>[norm(v),k]));

for(const pack of Object.values(packs))for(const k of Object.keys(stock))keys.set(norm(pack[k]),k);
const variants={
 queue:["Add to Queue","Zur Warteschlange hinzufügen","Añadir a cola","Agregar a la cola","Agregar a la lista de reproducción en curso","添加到队列","加入佇列","Добавить в список воспроизведения","Добавить в очередь воспроизведения","Adaugă în lista de așteptare","Thêm vào danh sách đợi","추가할 동영상 목록","播放待播清單","إضافة إلى قائمة الانتظار","Do kolejki","Dodaj do kolejki odtwarzania"],
 download:["Download video","Downloaden","Télécharger la vidéo","Descargar vídeo","Descargar video","Baixar","Fazer download","Transferir vídeo","ダウンロード","オフラインに一時保存","오프라인에 저장","डाउनलोड","Tải video xuống","Unduh","Завантажити відео","Скачать видео","تنزيل الفيديو"],
 later:["Guardar para ver más tarde","Guardar en la lista Ver más tarde","Guardar en Ver después","Save to Watch later","Enregistrer dans la playlist À regarder plus tard","In Später ansehen speichern","Salva in Guarda più tardi","Смотреть позже","稍后观看","加入稍後觀看","保存到稍后再看","後で見るに追加","Salvar em Assistir mais tarde","Guardar em Ver mais tarde","حفظ في قائمة المشاهدة لاحقًا","Zapisz na później"],
 playlist:["Guardar en playlist","Guardar en una lista","Guardar en lista de reproducción","Guardar en la lista de reproducción","Salvar em playlist","Salvar em uma playlist","In einer Playlist speichern","Enregistrer dans une liste de lecture","Añadir a una lista de reproducción","添加到播放列表","儲存到播放清單","加入播放清單","Salva in una playlist","حفظ في قائمة التشغيل","재생목록에 추가"],
 recommend:["Don't recommend this channel","Ne pas recommander cette chaîne","Ne plus recommander cette chaîne","No recomendar este canal","No recomendarme este canal","No volver a recomendar este canal","Não recomendar este canal","Keine Videos von diesem Kanal mehr empfehlen","Diesen Kanal nicht empfehlen","Не рекомендовать этот канал","Не рекомендовать канал","不要推荐此频道","不再推薦這個頻道","不推薦這個頻道","チャンネルをおすすめに表示しない","채널 추천 안 함","Non consigliare questo canale","Bu kanalı önerme","عدم اقتراح هذه القناة","Nie polecaj tego kanału"],
 interest:["Pas intéressée","Ça ne m'intéresse pas","Não estou interessado","Не цікаво","Не интересует это видео","ไม่สนใจ","관심없음","不感興趣","沒有興趣","Không quan tâm","Not interested"],
 report:["Report video","Signaler la vidéo","举报视频","Laporkan","Báo cáo","Αναφορά","بلاغ"],share:["Distribuie","Udostępnij","Delen","مشاركة الفيديو","Partager la vidéo","Chia sẻ","Compartir vídeo"],thanks:["Super Thanks","Super Thanks 보내기"],removeLater:["Entfernen aus Später ansehen","Remover da playlist Assistir mais tarde","Retirer de À regarder plus tard","Quitar de la lista Ver más tarde"]
};
for(const [k,labels] of Object.entries(variants))for(const label of labels)keys.set(norm(label),k);

keys.set("save to watch later","later");
keys.set("download video","download");
const icons={saveThumb:"M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5",similar:"M2 6h17l-4-4m4 4-4 4M22 18H5l4 4m-4-4 4-4",folder:"M2 5h8l2 3h10v12H2z M12 11v6m-3-3h6",remind:"M12 3a7 7 0 0 0-7 7v4l-2 3h18l-2-3v-4a7 7 0 0 0-7-7M10 20h4",snooze:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l5 2",copy:"M9 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2 M15 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2",thumb:"M3 4h18v16H3z M3 16l5-5 5 5 3-3 5 5 M15 8h1v1h-1z",search:"M16 16l6 6 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0"};
let context=null,pending=false;
function menuVideoId(link){
 const url=new URL(link.href);
 if(!/(^|\.)youtube\.com$/.test(url.hostname)&&url.origin!==location.origin)return;
 const id=url.pathname==="/watch"?url.searchParams.get("v"):url.pathname.match(/^\/(?:live|shorts)\/([\w-]+)/)?.[1];
 if(/^[\w-]{11}$/.test(id||""))return id;
}
function menuChoice(btn){
 let root=btn.closest(videoRoots),id;
 const watch=btn.closest("ytd-watch-metadata,ytd-video-primary-info-renderer,#above-the-fold");
 if(!root&&watch){root=watch;id=menuVideoId(location)}
 if(!root)return;
 // Nested lockups can put the menu and thumbnail in sibling elements.
 for(;root&&!id;){
  for(const a of root.querySelectorAll('a[href*="/watch?"],a[href*="/live/"],a[href*="/shorts/"]')){
   id=menuVideoId(a);if(id)break;
  }
  if(!id&&root.matches("ytd-reel-video-renderer[is-active]"))id=menuVideoId(location);
  if(!id)root=root.parentElement?.closest(videoRoots);
 }
 if(!id)return;
 const channelPath=p=>p.match(/^\/(?:@[^/]+|(?:channel|user|c)\/[^/]+)/)?.[0];
 let channel,author;
 for(const a of root.querySelectorAll("a[href]")){
  if(a.origin!==location.origin||!channelPath(a.pathname))continue;
  channel=channelPath(a.pathname);author=a.textContent.trim();if(author)break;
 }
 if(!channel&&root.closest("ytd-browse"))channel=channelPath(location.pathname);
 return {id,channel,title:videoTitle(root)||id,author:author||channel};
}
let trigger;
let contextRevision=0;
function visibleVideoMenu(){
 return [...layouts.keys()].some(m=>m.isConnected&&m.getClientRects().length&&getComputedStyle(m).visibility!=="hidden"&& !m.closest('[hidden],[aria-hidden="true"]'));
}
function capture(e){
 if(!prefs.on||e.button>0||(e.type==="keydown"&&!["Enter"," "].includes(e.key)))return;
 const path=e.composedPath().filter(n=>n instanceof Element);
 // Our own actions and their dialogs belong to the current video menu.
 if(path.some(n=>n.matches(menus+",.ytc-actions,dialog.yc-choice,#ytc-toast")))return;
 const btn=path.find(n=>n.matches("button,yt-icon-button,[role=button],yt-button-shape,ytd-menu-renderer,[aria-haspopup=menu]"));
 const next=btn&&menuChoice(btn);
 if(next&&e.isTrusted){context=next;trigger=btn;contextRevision++}
 else {
  // A synthetic click or a focus transition must not discard the selected video.
  if(!e.isTrusted)return;
  if(btn){contextRevision++;context=trigger=null;schedule();return}
  const revision=++contextRevision;
  setTimeout(()=>{
   if(revision===contextRevision&&!visibleVideoMenu()){
    context=trigger=null;schedule();
   }
  },300);
  return;
 }
 schedule();
 // YouTube often opens an existing dropdown after the initial click frame.
 if(context&&e.type!=="pointerdown"){
  const selected=context;
  for(const ms of [80,260,750])setTimeout(()=>{if(context===selected)schedule()},ms);
 }
}
for(const type of ["pointerdown","keydown","click"])window.addEventListener(type,capture,true);
document.addEventListener("visibilitychange",()=>{
 if(!document.hidden&&context&&prefs.on){schedule();setTimeout(schedule,150)}
});
window.addEventListener("focus",()=>{if(context&&prefs.on)schedule()});
document.addEventListener("yt-navigate-start",()=>{contextRevision++;context=trigger=null;schedule()});
function toast(text){
 document.querySelector("#ytc-toast")?.remove();
 if(locale()!=="en"){
 const l=dialogText[locale()].split("|");

 if(text.startsWith("Thumbnail")||text.startsWith("Download failed")||text.startsWith("Could not")||text.startsWith("Allow pop"))text=text.includes("started")?tr("download")+" ✓":l[4];
 }
 const t=document.createElement("div");t.id="ytc-toast";t.role="status";t.textContent=text;
 document.body.append(t);setTimeout(()=>t.remove(),2200);
}
function act(key,choice){
 const {id,channel}=choice;
 if(!prefs.on||!prefs[key])return;
 if(!["copy","thumb","search"].includes(key))return extraAction(key,choice);
 const link="https://youtu.be/"+id;
 if(key==="copy")navigator.clipboard.writeText(link).then(()=>toast(tr("copy")+" ✓"),()=>prompt(tr("copy"),link));
 if(key==="thumb")viewThumbnail(id).catch(()=>toast("Could not open thumbnail"));
 if(key==="search"){
  const q=prompt(tr("search")+" · "+channel.slice(1))?.trim();
  if(q)window.open("https://www.youtube.com"+channel+"/search?query="+encodeURIComponent(q),"_blank","noopener,noreferrer");
 }
}
const layouts=new Map();
function release(menu){
 const layout=layouts.get(menu);
 if(!layout)return;
 layout.observer.disconnect();layout.resize.disconnect();
 for(const el of layout.chain)el.classList.remove("ytc-expand");
 layout.frame.classList.remove("ytc-frame");
 layout.frame.style.removeProperty("--ytc-shift");
 layouts.delete(menu);
}
function fit(menu,host,box,items){
 const frame=host.closest("tp-yt-iron-dropdown,yt-anchored-panel-view-model,yt-dropdown-view-model")||menu;
 let layout=layouts.get(menu);
 if(!layout||layout.frame!==frame||layout.box!==box){
  release(menu);
  const chain=[];
  for(let p=host;p&&p!==frame;p=p.parentElement){
   chain.push(p);p.classList.add("ytc-expand");
  }
  frame.classList.add("ytc-frame");
  const observer=new MutationObserver(schedule);
  const resize=new ResizeObserver(schedule);
  resize.observe(frame);resize.observe(box);
  for(const el of [frame,...chain])observer.observe(el,{attributes:true,attributeFilter:["style","class","hidden"]});
  layouts.set(menu,{frame,box,chain,observer,resize});
  frame.scrollTop=0;
 }
 const row=items.find(i=>i.offsetHeight>0);
 if(row){
  const text=row.querySelector(".ytListItemViewModelTitle,.yt-list-item-view-model__title,yt-formatted-string,#text,.yt-core-attributed-string")||row;
  const style=getComputedStyle(text);
  box.style.setProperty("--ytc-ink",style.color);
  box.style.setProperty("--ytc-font",[style.fontWeight,style.fontSize,style.fontFamily].join(" "));
  box.style.setProperty("--ytc-row",Math.max(32,Math.min(44,row.offsetHeight))+"px");
 }
 const compact=frame.scrollHeight>innerHeight-16; if(compact)box.classList.add("yc-tight");else if(frame.scrollHeight+box.childElementCount*14<innerHeight-16)box.classList.remove("yc-tight");const rect=frame.getBoundingClientRect();
 const last=parseFloat(frame.style.getPropertyValue("--ytc-shift"))||0;
 const top=rect.top-last;
 const shift=Math.round(Math.max(8-top,Math.min(0,innerHeight-8-rect.height-top)));
 if(shift!==last)frame.style.setProperty("--ytc-shift",shift+"px");
}
window.addEventListener("resize",schedule);
new MutationObserver(schedule).observe(document.documentElement||document,{attributes:true,attributeFilter:["dark","class","style","data-theme"]});

function update(menu){
 if(!menu.getClientRects().length){release(menu);menu.querySelectorAll(".ytc-actions").forEach(n=>n.remove());return}
 const items=[...menu.querySelectorAll(rows)];
 let recognized=false;
 for(const item of items){
  const title=item.querySelector(".ytListItemViewModelTitle,.yt-list-item-view-model__title,yt-formatted-string,#text,.yt-core-attributed-string");
  const k=keys.get(norm((title||item).textContent))||keys.get(norm(item.getAttribute("aria-label")||""));
  if(k)recognized=true;
  item.toggleAttribute("data-ytc-off",!!k&&!prefs[k]);
 }
 const host=[...menu.querySelectorAll("tp-yt-paper-listbox,yt-list-view-model,[role=menu]")].find(n=>n.getClientRects().length&&n.querySelector(rows))||menu;
 for(const box of menu.querySelectorAll(".ytc-actions"))if(box.parentElement!==host)box.remove();
 const old=host.querySelector(".ytc-actions");
 if(context&&trigger?.isConnected&&!context.channel){
  const fresh=menuChoice(trigger);
  if(fresh?.id===context.id&&fresh.channel)Object.assign(context,fresh);
 }
 const choice=context;
 const enabled=Object.keys(actions).filter(k=>prefs[k]&&(!["search","folder"].includes(k)||choice?.channel));
 const videoMenu=trigger?.closest("ytd-menu-renderer,.yt-lockup-metadata-view-model__menu-button,.ytLockupMetadataViewModelMenuButton,[aria-haspopup=menu],.dropdown-trigger");
 if(!choice||!(recognized||(videoMenu&&items.length))||!enabled.length){old?.remove();release(menu);return}
 const hash=JSON.stringify([choice,enabled,locale()]);
 if(old?.dataset.key===hash)return fit(menu,host,old,items);
 old?.remove();
 const box=document.createElement("div");box.className="ytc-actions";box.dataset.key=hash;box.dir=locale()==="ar"?"rtl":"ltr";box.lang=locale();
 for(const k of enabled){
  const b=document.createElement("button");b.type="button";
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
  b.append(tr(k));b.onclick=e=>{e.preventDefault();e.stopPropagation();if(e.isTrusted)act(k,choice)};
   // Keep YouTube's delegated pointer handlers from treating our buttons as outside clicks.
  for(const type of ["pointerdown","pointerup","mousedown","mouseup"])b.addEventListener(type,e=>e.stopPropagation());
  box.append(b);
 }
 host.append(box);fit(menu,host,box,items);
}
function schedule(){
 if(pending)return;
 pending=true;
 requestAnimationFrame(()=>{
  pending=false;for(const [m,l] of layouts)if(!l.box.isConnected||!m.getClientRects().length)release(m);
  document.documentElement.classList.toggle("ytc-no-playables",prefs.on&&prefs.playables);
  document.documentElement.classList.toggle("ytc-no-shorts",prefs.on&&prefs.shorts);if(!prefs.on){for(const m of layouts.keys())release(m);document.querySelectorAll(".ytc-actions").forEach(n=>n.remove());document.querySelectorAll("[data-ytc-off]").forEach(n=>n.removeAttribute("data-ytc-off"));return}
  for(const menu of document.querySelectorAll(menus)){
   if(menu.parentElement?.closest(menus))continue;
   if(menu.matches("ytd-menu-popup-renderer,[role=menu]:has(yt-list-item-view-model)")||menu.closest(popups))update(menu);
  }
 });
}
subscribe(schedule);
// Watch visibility changes on popup containers only, not every video on the page.
const popupChanges=new MutationObserver(ms=>{
 if(prefs.on&&ms.some(m=>!m.target.closest(".ytc-actions")&&
  (m.target.matches(menus+", "+popups)||m.target.querySelector(menus))))schedule();
});
function trackPopups(){
 for(const p of document.querySelectorAll("ytd-popup-container,yt-popup-container"))
  popupChanges.observe(p,{subtree:true,attributes:true,attributeFilter:["hidden","aria-hidden","style","class","open","opened"]});
}
trackPopups();
new MutationObserver(ms=>{
 if(ms.some(m=>[...m.addedNodes].some(n=>n.matches?.("ytd-popup-container,yt-popup-container,ytd-app"))))trackPopups();
 if(prefs.on&&!pending&&ms.some(m=>m.target.parentElement?.closest(menus)||m.target.matches?.(menus)||[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches(menus)||n.querySelector(menus)))))schedule();
}).observe(document,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["aria-hidden","hidden"]});




;
const one=(s,r=document)=>r.querySelector(s);
const videoTitle=root=>one("#video-title,#video-title-link,.yt-lockup-metadata-view-model__title,.ytLockupMetadataViewModelTitle,h1,h3",root)?.textContent.trim()||one("a[title]",root)?.title;
const currentTitle=()=>videoTitle(one("ytd-watch-metadata")||document.createElement("div"))||document.title.replace(/ - YouTube$/,"");
const send=m=>chrome.runtime.sendMessage(m).catch(()=>null);
const videoId=()=>currentId()||location.pathname.match(/^\/(?:live|shorts)\/([\w-]+)/)?.[1];
function choose(label,options,run){
 const d=document.createElement("dialog");d.className="yc-choice";if(label===tr("folder"))d.dataset.folder="1";d.dir=locale()==="ar"?"rtl":"ltr";
 const h=document.createElement("h3");h.textContent=label;d.append(h);
 for(const [text,value] of [...options,[tr("cancel"),null]]){
  const b=document.createElement("button");b.textContent=text;b.onclick=()=>{d.close();if(value!==null)run(value)};d.append(b);
 }
 d.onclose=()=>d.remove();document.body.append(d);d.showModal();
}
function extraAction(k,{id,title,channel,author}){
 if(k==="saveThumb")viewThumbnail(id,true).catch(()=>toast("Download failed"));
 if(k==="similar")window.open("/results?search_query="+encodeURIComponent(title.replace(/\[[^\]]*\]|\([^)]*\)/g,"").trim()||title),"_blank","noopener");
 if(k==="folder"&&prefs.pro&&prefs.folder)choose(tr("folder"),[...prefs.folders.map(f=>[f.name,f.name]),[tr("newfolder"),""]],async name=>{
  name=name||prompt(tr("newfolder"))?.trim();if(!name)return;
  const folders=structuredClone(prefs.folders);
  let f=folders.find(x=>x.name===name);
  if(!f){f={name,channels:[]};folders.push(f)}
  if(!f.channels.some(c=>c.path===channel))f.channels.push({path:channel,name:author||channel});
  await save({folders});toast("✓ "+name);
 });
 if(k==="remind"||k==="snooze")choose(tr(k),[[unit(15,"minute"),15],[unit(1,"hour"),60],[unit(24,"hour"),1440],[unit(1,"week"),10080],[unit(30,"day"),43200],[guide("minutes"),0]],async n=>{
  n=n||Number(prompt(guide("minutes")+" · 1–525600","30"));if(!Number.isFinite(n)||n<=0||n>525600)return;
  const when=Date.now()+n*60000;
  if(k==="remind"){const success=await send({type:"reminder",id,title,when});toast(tr("remind")+(success?" ✓":" ⚠"));if(success)await reminderNotice()}
  else{await save({hidden:{...prefs.hidden,[id]:{title,when}}});toast(tr("snooze")+" ✓")}
 });
}
function views(text){
 const match=text.match(/([\d,.]+)\s*([KMB]?)\s*(?:views?|watching)\b/i);
 return match?Number(match[1].replaceAll(",",""))*({K:1e3,M:1e6,B:1e9}[match[2].toUpperCase()]||1):/no views/i.test(text)?0:Infinity;
}
const words=s=>s.toLowerCase().split(/[,،、，\n]/).map(w=>w.trim()).filter(Boolean);
function filterCard(c){
 const link=one('a[href*="/watch?"],a[href^="/live/"]',c);
 const u=link&&new URL(link.href);
 const id=u?.searchParams.get("v")||u?.pathname.split("/")[2];
 let hide=false,blur=false;
 if(id&&prefs.on){
  const title=(videoTitle(c)||link.getAttribute("aria-label")||"").toLowerCase();
  const meta=[...c.querySelectorAll("#metadata-line span,.yt-content-metadata-view-model__metadata-text,.ytContentMetadataViewModelMetadataText,yt-badge-shape,yt-thumbnail-badge-view-model,ytd-badge-supported-renderer")].map(n=>n.textContent).join(" ");const text=(meta+" "+(link.getAttribute("aria-label")||"")+" "+c.textContent).replace(/\s+/g," ");
  const labels=packs[resolveLang(document.documentElement.lang||navigator.language)];const progress=one('#progress,.ytThumbnailOverlayProgressBarHostWatchedProgressBar,.yt-thumbnail-overlay-progress-bar-view-model__progress-bar,[class*="WatchedProgressBar"],[role=progressbar]',c);
  const percent=parseFloat(progress?.getAttribute("aria-valuenow")||progress?.style.width||one('[style*="width"]',progress||document.createElement("div"))?.style.width||"0");
  const folder=prefs.folder&&prefs.filter&&prefs.folders.find(f=>f.name===prefs.filter);
  const channel=one('a[href^="/@"],a[href^="/channel/"],a[href^="/c/"],a[href^="/user/"]',c)?.pathname;
  hide=prefs.snooze&&prefs.hidden[id]?.when>Date.now()||prefs.watched&&percent>=prefs.threshold||
    prefs.live&&(meta.includes(labels.liveBadge)||!!one('[overlay-style="LIVE"],.badge-style-type-live-now,[aria-label="Live"],[aria-label="LIVE"]',c)||/\bLIVE\b|\bwatching now\b|\d\s+watching\b/.test(text))||
    prefs.upcoming&&(meta.includes(labels.upcomingBadge)||/\bpremieres\b|upcoming|scheduled for|notify me/i.test(text)||!!one('[overlay-style="UPCOMING"]',c))||
    prefs.minEnabled&&viewCount(text)<prefs.minimum||prefs.blackEnabled&&words(prefs.black).some(w=>title.includes(w))||
    folder&&location.pathname.startsWith("/feed/subscriptions")&&channel&&!folder.channels.some(ch=>ch.path===channel);
  blur=prefs.spoilerEnabled&&words(prefs.spoilers).some(w=>title.includes(w))&&c.dataset.ycReveal!==id;
 }
 c.toggleAttribute("data-yc-hide",!!hide);c.toggleAttribute("data-yc-blur",!!blur);
 if(blur){c.dataset.ycSpoiler=id;c.dataset.ycLabel=helpText("reveal")||"Spoiler · Click to reveal"}
}
document.addEventListener("click",e=>{
 const c=e.target.closest?.("[data-yc-blur]");if(!c||!prefs.on)return;
 e.preventDefault();e.stopImmediatePropagation();c.dataset.ycReveal=c.dataset.ycSpoiler;c.removeAttribute("data-yc-blur");
},true);
let scanTimer;
function scan(){
 scanTimer=0;
 const root=document.documentElement;if(!root)return;
 for(const key of ["preview","cinema","oled"])root.classList.toggle("yc-"+key,prefs.on&&prefs[key]&&(key!=="cinema"||location.pathname==="/watch"));
 const refresh=one("#yc-refresh");
 const slot=one("ytd-masthead #end");
 if(prefs.on&&prefs.refresh&&location.pathname==="/"&&slot){
  if(!refresh){const b=document.createElement("button");b.id="yc-refresh";b.title=tr("refresh");b.textContent="↻";b.onclick=()=>location.reload();slot.prepend(b)}
 }else refresh?.remove();
 if(prefs.on&&(prefs.watched||prefs.live||prefs.upcoming||prefs.black||prefs.spoilers||prefs.minimum||prefs.filter||Object.keys(prefs.hidden).length)){
  document.querySelectorAll(cards).forEach(c=>{if(!c.parentElement?.closest(cards))filterCard(c)});
 }else document.querySelectorAll("[data-yc-hide],[data-yc-blur]").forEach(c=>{c.removeAttribute("data-yc-hide");c.removeAttribute("data-yc-blur")});
}
function rescan(){if(!scanTimer)scanTimer=setTimeout(scan,180)}
new MutationObserver(ms=>{
 if(prefs.on&&!scanTimer&&ms.some(m=>m.target.parentElement?.closest(cards)||[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches(cards+",ytd-masthead")||n.querySelector(cards)))))rescan();
}).observe(document,{subtree:true,childList:true,characterData:true});
document.addEventListener("yt-navigate-finish",rescan);
for(const evt of ["pointerover","mouseover","mouseenter","pointerenter"])document.addEventListener(evt,e=>{
 if(prefs.on&&prefs.preview&&e.target.closest?.(cards)&&!e.target.closest("button,[role=button]"))e.stopImmediatePropagation();
},true);
let pauseAt=0,timerId="",handle,lastTick=performance.now(),played=0,who="",fps=30,tracked=null;
function cancelTimer(){clearTimeout(handle);pauseAt=0;timerId=""}
function expire(){
 if(prefs.on&&timerId===videoId()&&pauseAt&&Date.now()>=pauseAt-100){movie()?.pause();toast(tr("pauseTimer")+" ✓");cancelTimer()}
}
function arm(){
 clearTimeout(handle);handle=setTimeout(()=>Date.now()<pauseAt?arm():expire(),Math.min(2147483000,Math.max(0,pauseAt-Date.now())));
}
function measure(v){
 if(!v.requestVideoFrameCallback||v===tracked)return;
 tracked=v;fps=30;let last;
 const frame=(_,meta)=>{
  if(v!==tracked||!prefs.on||!prefs.frames||!v.isConnected){if(v===tracked)tracked=null;return}
  if(last){
   const rate=(meta.presentedFrames-last.presentedFrames)/(meta.mediaTime-last.mediaTime);
   if(rate>=10&&rate<=121)fps=rate;
  }
  last=meta;v.requestVideoFrameCallback(frame);
 };
 v.requestVideoFrameCallback(frame);
}
function captureFrame(v){
 try{
  const c=document.createElement("canvas");c.width=240;c.height=135;
  const scale=Math.min(240/v.videoWidth,135/v.videoHeight),w=v.videoWidth*scale,h=v.videoHeight*scale;
  c.getContext("2d").drawImage(v,(240-w)/2,(135-h)/2,w,h);
  return c.toDataURL("image/jpeg",.8);
 }catch{return ""}
}
async function control(m){
 const v=movie(),id=videoId();
 if(!prefs.on||!v||!id)return {error:guide("openVideo")};
 if(m.type==="expire"){if(m.id===timerId&&m.when===pauseAt)expire();return {}}
 if(m.type==="state")return {title:currentTitle(),pauseAt,id};
 if(m.type==="timer"&&prefs.pauseTimer){
  cancelTimer();pauseAt=m.seconds?Date.now()+m.seconds*1000:0;timerId=id;
  if(pauseAt)arm();
  await send({type:"timer",id,when:pauseAt});return {pauseAt};
 }
 if(ad()||v.readyState<2)return {error:phrase("Wait for the video to start, then try again.",guide("openVideo"))};
 if(m.type==="step"&&prefs.frames){
  v.pause();v.currentTime=Math.max(0,Math.min(v.duration,v.currentTime+m.dir/fps));return {time:v.currentTime};
 }
 if(m.type==="mark"){
  const t=v.currentTime;
  await save({["mark:"+Date.now()]:{id,title:currentTitle(),time:t,duration:Number.isFinite(v.duration)?v.duration:null,image:captureFrame(v)}});
  return {ok:true};
 }
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 if(!["state","timer","expire","step","mark"].includes(m.type))return;
 control(m).then(reply,()=>reply({error:word("failed")}));return true;
});
subscribe(()=>{
 if(!prefs.stats){played=0;who=""}if(!prefs.pro||!prefs.folder)document.querySelectorAll(".yc-choice[data-folder]").forEach(d=>d.close());if(!prefs.pauseTimer&&pauseAt){cancelTimer();send({type:"timer",id:"00000000000",when:0})}if(!prefs.on){cancelTimer();played=0;document.querySelectorAll(".yc-choice").forEach(d=>d.close())}
 rescan();
});
setInterval(()=>{
 if(!chrome.runtime.id||!prefs.on){lastTick=performance.now();return}
 const v=movie(),id=videoId(),now=performance.now(),elapsed=Math.min(65,(now-lastTick)/1000);lastTick=now;
 if(pauseAt&&timerId!==id){cancelTimer();send({type:"timer",id:id||"00000000000",when:0})}
 if(v&&prefs.frames)measure(v);
 if(v&&id&&!v.paused&&!v.ended&&v.readyState>=3&&!ad()&&prefs.stats){
  who=one("ytd-watch-metadata #channel-name a,#owner #channel-name a,ytd-reel-video-renderer[is-active] #channel-name a")?.textContent.trim()||"Other channels";
  played+=elapsed;
 }
 if(played>=5||played&&(!v||v.paused)){send({type:"tick",seconds:played,channel:who}).then(showLimit);played=0}
},1000);
setInterval(()=>{
 if(!prefs.on)return;
 const hidden=Object.fromEntries(Object.entries(prefs.hidden).filter(([,v])=>v.when>Date.now()));
 if(Object.keys(hidden).length!==Object.keys(prefs.hidden).length)save({hidden});
},15000);



function viewCount(text){
 const loc=resolveLang(document.documentElement.lang||navigator.language);
 const words=[packs[loc].viewWord,"views?","watching","Aufruf","visualizaciones","vues?","visualizações","次观看","次观看","次觀看","回視聴","회","просмотр","lượt xem","x ditonton","kali ditonton","مشاهد","views"].join("|");
 const unitNames="тыс|млн|млрд|тис|млрд|mil millones|mil|mio|mrd|mln|tys|tis|tr|nghìn|triệu|rb|jt|พัน|หมื่น|แสน|ล้าน|ألف|مليون|हज़ार|हजार|लाख|करोड़|万|億|億|亿|萬|만|천|억|[KMBN]";
 const clean=text.normalize("NFKC").replace(/[٠-٩۰-۹०-९]/g,c=>String(c.charCodeAt(0)-(c>="०"?2406:c>="۰"?1776:1632))).replace(/٫/g,".").replace(/٬/g,"");
 const match=clean.match(new RegExp("([0-9]+(?:[., ]\\d+)*?)\\s*("+unitNames+")?\\.?\\s*(?:"+words+")","iu"));
 if(!match)return /no views/i.test(clean)?0:Infinity;
 const suffix=(match[2]||"").toLowerCase();
 const scale=!suffix?1:/^(b|mrd|млрд|mil millones)$/.test(suffix)?1e9:/^(億|亿|억)$/.test(suffix)?1e8:suffix==="करोड़"?1e7:/^(m|mio|mln|млн|triệu|tr|jt|ล้าน|مليون)$/.test(suffix)?1e6:/^(แสน|लाख)$/.test(suffix)?1e5:/^(万|萬|만|หมื่น)$/.test(suffix)?1e4:1000;
 return Number(match[1].replace(/ /g,"").replace(/[.,]/g,suffix?".":""))*scale;
}

const reminderCopy={
 en:["Confirm you have notifications for your browser enabled on your device","Don't show again","OK"],
 "zh-CN":["请确认已在设备上开启浏览器通知","不再显示","确定"],
 "zh-TW":["請確認已在裝置上開啟瀏覽器通知","不再顯示","確定"],
 ja:["端末でブラウザの通知が有効になっていることを確認してください","今後表示しない","確認"],
 ko:["기기에서 브라우저 알림이 켜져 있는지 확인하세요","다시 표시하지 않기","확인"],
 "es-419":["Confirma que las notificaciones del navegador estén activadas en tu dispositivo","No volver a mostrar","Aceptar"],
 "es-ES":["Comprueba que las notificaciones del navegador estén activadas en tu dispositivo","No volver a mostrar","Aceptar"],
 "pt-BR":["Confirme se as notificações do navegador estão ativadas no seu dispositivo","Não mostrar novamente","OK"],
 "pt-PT":["Confirme que as notificações do navegador estão ativas no seu dispositivo","Não voltar a mostrar","OK"],
 ru:["Убедитесь, что на устройстве включены уведомления браузера","Больше не показывать","ОК"],
 de:["Prüfe, ob Browserbenachrichtigungen auf deinem Gerät aktiviert sind","Nicht mehr anzeigen","OK"],
 fr:["Vérifiez que les notifications du navigateur sont activées sur votre appareil","Ne plus afficher","OK"],
 it:["Verifica che le notifiche del browser siano attive sul dispositivo","Non mostrare più","OK"],
 pl:["Sprawdź, czy powiadomienia przeglądarki są włączone na urządzeniu","Nie pokazuj ponownie","OK"],
 tr:["Cihazınızda tarayıcı bildirimlerinin açık olduğunu doğrulayın","Tekrar gösterme","Tamam"],
 uk:["Переконайтеся, що на пристрої ввімкнено сповіщення браузера","Більше не показувати","Гаразд"],
 th:["ตรวจสอบว่าเปิดการแจ้งเตือนของเบราว์เซอร์ในอุปกรณ์แล้ว","ไม่ต้องแสดงอีก","ตกลง"],
 id:["Pastikan notifikasi browser di perangkat Anda aktif","Jangan tampilkan lagi","Oke"],
 vi:["Hãy kiểm tra xem thông báo của trình duyệt đã được bật trên thiết bị chưa","Không hiện lại","OK"],
 cs:["Ověřte, že máte v zařízení zapnutá oznámení prohlížeče","Příště nezobrazovat","OK"],
 ar:["تأكد من تفعيل إشعارات المتصفح على جهازك","عدم العرض مرة أخرى","حسنًا"],
 hu:["Ellenőrizd, hogy a böngésző értesítései engedélyezve vannak-e az eszközödön","Ne jelenjen meg újra","Rendben"],
 ro:["Verifică dacă notificările browserului sunt activate pe dispozitiv","Nu mai afișa","OK"],
 el:["Βεβαιώσου ότι οι ειδοποιήσεις του προγράμματος περιήγησης είναι ενεργές στη συσκευή σου","Να μην εμφανιστεί ξανά","Εντάξει"],
 hi:["पुष्टि करें कि आपके डिवाइस पर ब्राउज़र की सूचनाएं चालू हैं","फिर न दिखाएं","ठीक है"]
};
async function reminderNotice(){
 const {skipReminderNotice}=await chrome.storage.local.get("skipReminderNotice");
 if(skipReminderNotice||!prefs.on||!prefs.remind||one("#yc-reminder-notice[open]"))return;
 const [message,caption,ok]=reminderCopy[locale()]||reminderCopy.en;
 const d=document.createElement("dialog");
 d.id="yc-reminder-notice";d.className="yc-choice";d.lang=locale();d.dir=locale()==="ar"?"rtl":"ltr";
 d.setAttribute("aria-labelledby","yc-reminder-title");
 const h=document.createElement("h3");h.id="yc-reminder-title";h.textContent=message;
 const label=document.createElement("label"),check=document.createElement("input");
 check.type="checkbox";label.append(check,document.createTextNode(caption));
 const button=document.createElement("button");button.textContent=ok;button.autofocus=true;
 button.onclick=()=>{if(check.checked)save({skipReminderNotice:true});d.close();d.remove()};
 d.onclose=()=>d.remove();d.append(h,label,button);document.body.append(d);d.showModal();
}



;
function showLimit(text){
 if(typeof text!=="string"||!prefs.on||!prefs.pro||!prefs.stats||!prefs.limits?.screen)return
 const d=document.createElement("dialog")
 d.className="yc-choice";d.id="yc-limit"
 const h=document.createElement("h3"),b=document.createElement("button")
 h.textContent=word("limits")+" · "+text;b.textContent=word("continue")
 b.onclick=()=>d.close();d.onclose=()=>d.remove()
 d.append(h,b);document.body.append(d);d.showModal()
}
let skin
subscribe(()=>{
 if(!prefs.on||!prefs.pro||!prefs.stats||!prefs.limits?.screen)one("#yc-limit")?.close()
 skin?.remove()
 const p=prefs.palette
 if(!prefs.pro||!prefs.on||!readable(p))return
 skin=document.createElement("style")
 skin.textContent="html:not(.yc-oled):not(.yc-cinema) :is(ytd-app,ytd-masthead,ytd-guide-renderer,ytd-page-manager,ytd-watch-flexy){--yt-spec-base-background:"+p.base+"!important;--yt-spec-raised-background:"+p.panel+"!important;--yt-spec-menu-background:"+p.panel+"!important;--yt-spec-text-primary:"+p.ink+"!important;--yt-spec-text-secondary:"+p.ink+"!important;--yt-spec-call-to-action:"+p.accent+"!important;color:"+p.ink+"!important;background-color:"+p.base+"!important}html:not(.yc-oled):not(.yc-cinema) ytd-app :is(#video-title,#video-title-link){color:"+p.ink+"!important}"
 document.documentElement.append(skin)
})
function shortcut(e){
 if(!e.isTrusted||e.defaultPrevented||!prefs.on||!prefs.pro||e.repeat||e.isComposing||!e.altKey||!e.shiftKey||e.ctrlKey||e.metaKey||e.composedPath().some(n=>n.isContentEditable||n.matches?.("input,textarea,select,button,dialog,[role=textbox],[role=combobox]")))return
 const key=e.code.match(/^(?:Key|Digit)([A-Z0-9])$/)?.[1]
 const action=key&&hotActions.find(a=>prefs.bindings[a]===key)
 if(!action)return
 if(["prev","next"].includes(action)&&!prefs.frames)return
 e.preventDefault();e.stopImmediatePropagation()
 if(action==="bookmarks"||["prev","next"].includes(action)){
  control(action==="bookmarks"?{type:"mark"}:{type:"step",dir:action==="prev"?-1:1}).then(v=>toast(v.error||tr(action==="bookmarks"?"bookmarks":"frames")+" ✓"))
 }else save({[action]:!prefs[action]})
}
window.addEventListener("keydown",shortcut,true)

;
(()=>{
 let active="",epoch=0,value=null,retry=0,timer,watching=false
 const chip=document.createElement("span")
 chip.className="ytc-estimate"
 chip.setAttribute("dir","auto")
 function reset(){
  clearTimeout(retry);epoch++;active="";value=null;retry=0;chip.remove()
 }
 function update(){
  const id=location.pathname==="/watch"&&currentId()
  if(!prefs.on||!prefs.dislike||!id||!/^[\w-]{11}$/.test(id)){if(active)reset();return}
  if(id!==active&&active)reset()
  const btn=document.querySelector("ytd-watch-metadata dislike-button-view-model button, ytd-watch-metadata #segmented-dislike-button button, #top-level-buttons-computed dislike-button-view-model button, ytd-watch-metadata .ytDislikeButtonViewModelHost button, ytd-watch-metadata ytd-segmented-like-dislike-button-renderer ytd-toggle-button-renderer:nth-of-type(2) button")
  if(!btn){chip.remove();return}
  // Leave counts from YouTube or another installed extension alone.

  const existing=btn.cloneNode(true)
  existing.querySelectorAll(".ytc-estimate,svg,yt-touch-feedback-shape").forEach(n=>n.remove())
  if(/\p{N}/u.test(existing.textContent)||btn.querySelector("#text.ytd-toggle-button-renderer:not(:empty),.ryd-dislike-count")){
   chip.remove();return
  }
  if(!active){
   active=id
   const token=++epoch
   ask("dislikeCount",{id}).catch(()=>null).then(n=>{
    if(epoch!==token||id!==currentId()||location.pathname!=="/watch"||!prefs.on||!prefs.dislike)return
    if(Number.isSafeInteger(n)&&n>=0){value=n;update()}
    else if(!retry){retry=setTimeout(()=>{if(epoch===token){active="";update()}},65000)}
   })
  }
  if(value===null)return
  const lang=prefs.language||navigator.language
  const text="≈"+new Intl.NumberFormat(lang,{notation:"compact",maximumFractionDigits:1}).format(value)
  if(chip.textContent!==text)chip.textContent=text
  chip.title="Return YouTube Dislike · ≈"+value.toLocaleString(lang)
  if(chip.parentNode!==btn)btn.append(chip)
 }
 function schedule(){if(watching&&!timer)timer=setTimeout(()=>{timer=null;update()},140)}
 const observer=new MutationObserver(records=>{
  if(!chip.isConnected||records.some(r=>r.target.parentElement?.closest("dislike-button-view-model,#segmented-dislike-button,.ytDislikeButtonViewModelHost")||r.target===chip.parentNode))schedule()
 })
 subscribe(()=>{
  const enabled=prefs.dislike===true&&prefs.on===true
  if(enabled!==watching){
   watching=enabled
   if(enabled)observer.observe(document.documentElement,{childList:true,subtree:true})
   else{observer.disconnect();reset()}
  }
  if(enabled)update()
 })
 for(const event of ["yt-navigate-finish","yt-page-data-updated","popstate","pageshow"])window.addEventListener(event,schedule)
 window.addEventListener("yt-navigate-start",()=>{if(watching){clearTimeout(timer);timer=null;reset()}})
})();


}if(document.documentElement)start();else{const observer=new MutationObserver(()=>{if(document.documentElement){observer.disconnect();start()}});observer.observe(document,{childList:true})}})();