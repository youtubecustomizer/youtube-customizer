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
