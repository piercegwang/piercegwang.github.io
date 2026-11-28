;;; export-org.el --- Export content/*.org to JSON for the site  -*- lexical-binding: t; -*-

;; Usage (from the repository root):
;;   emacs --batch -l scripts/export-org.el
;;
;; Reads content/{events,media,repertoire,bio,studio}.org and writes
;; src/data/{events,media,repertoire,bio,studio}.json. The export stops with
;; an error (non-zero exit) if the content breaks the schema, so a bad edit
;; never reaches the site.

(require 'org)
(require 'ox-html)
(require 'json)

(defvar pgw-root
  (file-name-directory
   (directory-file-name
    (file-name-directory (or load-file-name buffer-file-name default-directory))))
  "Repository root, one level above scripts/.")

(defvar pgw-default-zone "America/New_York")

(defun pgw--content (name) (expand-file-name (concat "content/" name) pgw-root))
(defun pgw--out (name) (expand-file-name (concat "src/data/" name) pgw-root))

(defmacro pgw--with-org (file &rest body)
  "Run BODY in a temporary org-mode buffer holding FILE."
  (declare (indent 1))
  `(with-temp-buffer
     (insert-file-contents ,file)
     (org-mode)
     (goto-char (point-min))
     ,@body))

(defun pgw--prop (name)
  "Value of property NAME for the headline at point, or nil when empty."
  (let ((v (org-entry-get nil name)))
    (and v (not (string-empty-p (string-trim v))) (string-trim v))))

(defun pgw--require (name &optional what)
  (or (pgw--prop name)
      (user-error "%s: missing required property %s"
                  (or what (org-get-heading t t t t)) name)))

(defun pgw--flag (name)
  "JSON true when the property NAME is t/yes/true, otherwise JSON false."
  (let ((v (pgw--prop name)))
    (if (and v (member (downcase v) '("t" "yes" "true"))) t :json-false)))

(defun pgw--body-html ()
  "Body of the headline at point (below its property drawer, above any child
headline) exported as an HTML fragment. Nil when the body is empty."
  (let* ((beg (save-excursion (org-end-of-meta-data t) (point)))
         (end (save-excursion
                (or (outline-next-heading) (goto-char (point-max)))
                (point)))
         (text (string-trim (buffer-substring-no-properties beg end))))
    (unless (string-empty-p text)
      (string-trim
       (org-export-string-as
        text 'html t
        '(:with-toc nil :section-numbers nil :with-sub-superscript t))))))

(defun pgw--timestamp (value zone)
  "Parse the org timestamp VALUE, read as wall-clock time in ZONE.
Return (ISO-8601-WITH-OFFSET . EPOCH-FLOAT)."
  (let ((parsed (org-parse-time-string value)))
    (unless (and parsed (nth 3 parsed) (nth 4 parsed) (nth 5 parsed))
      (user-error "Could not parse timestamp %S" value))
    (let* ((epoch (encode-time
                   (list (or (nth 0 parsed) 0) (or (nth 1 parsed) 0)
                         (or (nth 2 parsed) 0)
                         (nth 3 parsed) (nth 4 parsed) (nth 5 parsed)
                         nil -1 zone))))
      (cons (format-time-string "%Y-%m-%dT%H:%M:%S%:z" epoch zone)
            (float-time epoch)))))

(defun pgw--date-only (value)
  "ISO date (YYYY-MM-DD) for an org timestamp VALUE, or nil."
  (let ((parsed (org-parse-time-string value)))
    (and parsed
         (format "%04d-%02d-%02d" (nth 5 parsed) (nth 4 parsed) (nth 3 parsed)))))

(defun pgw--collect (fn)
  "Call FN at every headline of the current buffer; return the non-nil results."
  (let (acc)
    (org-map-entries
     (lambda ()
       (let ((r (funcall fn)))
         (when r (push r acc)))))
    (nreverse acc)))

(defun pgw--ids-unique (items what)
  (let ((seen (make-hash-table :test 'equal)))
    (dolist (item items)
      (let ((id (alist-get 'id item)))
        (when (gethash id seen)
          (user-error "%s: duplicate CUSTOM_ID %s" what id))
        (puthash id t seen)))))

(defun pgw--vector (list) (vconcat list))

;;; Events

(defun pgw--event ()
  (when (= (org-current-level) 1)
    (let* ((title (org-get-heading t t t t))
           (id (pgw--require "CUSTOM_ID" title))
           (zone (or (pgw--prop "TZ") pgw-default-zone))
           (start (pgw--timestamp (pgw--require "START" title) zone))
           (venue (pgw--prop "VENUE"))
           (org (pgw--prop "ORG"))
           (link (pgw--prop "LINK")))
      `((id . ,id)
        (title . ,title)
        (start . ,(car start))
        (epoch . ,(cdr start))
        (timezone . ,zone)
        ,@(and venue `((venue . ,venue)))
        ,@(and org `((organization . ,org)))
        ,@(and link `((link . ,link)))
        (body . ,(pgw--body-html))))))

(defun pgw--events ()
  (let* ((events
          (pgw--with-org (pgw--content "events.org")
            (pgw--collect #'pgw--event))))
    (pgw--ids-unique events "events.org")
    (sort events (lambda (a b) (> (alist-get 'epoch a) (alist-get 'epoch b))))))

;;; Media

(defun pgw--youtube-id (url)
  (cond ((string-match "youtu\\.be/\\([A-Za-z0-9_-]+\\)" url) (match-string 1 url))
        ((string-match "[?&]v=\\([A-Za-z0-9_-]+\\)" url) (match-string 1 url))))

(defun pgw--media ()
  (let ((items
         (pgw--with-org (pgw--content "media.org")
           (pgw--collect
            (lambda ()
              (when (= (org-current-level) 1)
                (let* ((title (org-get-heading t t t t))
                       (id (pgw--require "CUSTOM_ID" title))
                       (type (pgw--require "TYPE" title))
                       (url (pgw--require "URL" title))
                       (youtube (and (string= type "video") (pgw--youtube-id url)))
                       (event (pgw--prop "EVENT"))
                       (recorded (pgw--prop "RECORDED"))
                       (composer (pgw--prop "COMPOSER"))
                       (work (pgw--prop "WORK"))
                       (performers (pgw--prop "PERFORMERS"))
                       (tags (org-get-tags nil t)))
                  (unless (member type '("video" "audio"))
                    (user-error "%s: TYPE must be video or audio, got %s" title type))
                  (when (and (string= type "video") (not youtube))
                    (user-error "%s: could not read a YouTube id from URL %s" title url))
                  `((id . ,id)
                    (title . ,title)
                    (type . ,type)
                    (url . ,url)
                    ,@(and youtube `((youtubeId . ,youtube)))
                    ,@(and composer `((composer . ,composer)))
                    ,@(and work `((work . ,work)))
                    ,@(and performers `((performers . ,performers)))
                    ,@(and recorded `((recorded . ,(pgw--date-only recorded))))
                    ,@(and event `((eventId . ,event)))
                    (featured . ,(pgw--flag "FEATURED"))
                    (needsReview . ,(pgw--flag "NEEDS_REVIEW"))
                    (tags . ,(pgw--vector tags))
                    (body . ,(pgw--body-html))))))))))
    (pgw--ids-unique items "media.org")
    items))

;;; Repertoire

(defun pgw--repertoire-item ()
  (let ((state (org-get-todo-state))
        (composer (pgw--prop "COMPOSER"))
        (composed (pgw--prop "COMPOSED"))
        (arrangement (pgw--prop "ARRANGEMENT")))
    (when (or state composer composed arrangement)
      (let ((path (org-get-outline-path)))
        `((title . ,(org-get-heading t t t t))
          (status . ,(pcase state
                       ("PERFORMED" "performed")
                       ("LEARNED" "learned")
                       ("WIP" "wip")
                       (_ "none")))
          (category . ,(string-join path " / "))
          ,@(and composer `((composer . ,composer)))
          ,@(and composed `((composed . ,composed)))
          ,@(and arrangement `((arrangement . ,arrangement))))))))

(defun pgw--repertoire ()
  (let ((items
         (pgw--with-org (pgw--content "repertoire.org")
           (pgw--collect #'pgw--repertoire-item))))
    (vconcat items)))

;;; Prose pages (bio and studio): one section per top-level headline

(defun pgw--sections ()
  (pgw--collect
   (lambda ()
     (when (= (org-current-level) 1)
       (let ((id (pgw--prop "CUSTOM_ID")))
         `((id . ,(or id (org-get-heading t t t t)))
           (title . ,(org-get-heading t t t t))
           (body . ,(pgw--body-html))))))))

(defun pgw--prose (file)
  (pgw--with-org (pgw--content file)
    (vconcat (pgw--sections))))

;;; Cross-file checks

(defun pgw--check-media-events (media events)
  (let ((ids (mapcar (lambda (e) (alist-get 'id e)) events)))
    (dolist (m media)
      (let ((ev (alist-get 'eventId m)))
        (when (and ev (not (member ev ids)))
          (user-error "media.org: %s points at unknown event %s"
                      (alist-get 'id m) ev))))))

(defun pgw--attach-media (events media)
  "Add a `media' list of recording ids to each event that has recordings."
  (dolist (e events)
    (let ((ids (delq nil
                     (mapcar (lambda (m)
                               (and (equal (alist-get 'eventId m) (alist-get 'id e))
                                    (alist-get 'id m)))
                             media))))
      (when ids
        (nconc e `((media . ,(vconcat ids)))))))
  events)

;;; Writing

(defun pgw--write-json (name data)
  (let ((json-encoding-pretty-print t)
        (out (pgw--out name)))
    (make-directory (file-name-directory out) t)
    (with-temp-file out
      (insert (json-encode data))
      (insert "\n"))
    (message "wrote %s" (file-relative-name out pgw-root))))

(defun pgw-export ()
  (let* ((events (pgw--events))
         (media (pgw--media))
         (repertoire (pgw--repertoire))
         (bio (pgw--prose "bio.org"))
         (studio (pgw--prose "studio.org")))
    (pgw--check-media-events media events)
    (setq events (pgw--attach-media events media))
    ;; epoch is only used for sorting; keep it out of the JSON
    (setq events (mapcar (lambda (e) (assq-delete-all 'epoch e)) events))
    (pgw--write-json "events.json" (vconcat events))
    (pgw--write-json "media.json" (vconcat media))
    (pgw--write-json "repertoire.json" repertoire)
    (pgw--write-json "bio.json" `((sections . ,bio)))
    (pgw--write-json "studio.json" `((sections . ,studio)))
    (message "export ok: %d events, %d media, %d repertoire items"
             (length events) (length media) (length repertoire))))

(pgw-export)

;;; export-org.el ends here
