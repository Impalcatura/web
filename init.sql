-- Table: kuiz
CREATE TABLE if not exists kuiz (
    kid int NOT NULL PRIMARY KEY AUTO_INCREMENT,
    created TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    lang VARCHAR(2) NOT NULL,
    level INT NOT NULL,
    topic VARCHAR(32) NOT NULL,
    
    title VARCHAR(128) NOT NULL,
    description TEXT NOT NULL,
    img_id INT NOT NULL,

    UNIQUE(lang, level, topic)
);

-- Table: slide
CREATE TABLE if not exists slide (
    sid INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    options JSON NOT NULL,
    explanation TEXT NOT NULL,
    img_id INT NOT NULL,

    kid INT NOT NULL,
    FOREIGN KEY (kid) REFERENCES kuiz(kid) ON DELETE CASCADE
);

-- Table: img
CREATE TABLE if not exists img (
    img_id INT NOT NULL PRIMARY KEY,
    aspect_ratio FLOAT NOT NULL,
    avif MEDIUMBLOB NOT NULL
);

-- Table: ogg
CREATE TABLE if not exists question_ogg (
    id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    ogg MEDIUMBLOB NOT NULL,
    
    sid INT NOT NULL,
    FOREIGN KEY (sid) REFERENCES slide(sid) ON DELETE CASCADE
);

CREATE TABLE if not exists explanation_ogg (
    id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    ogg MEDIUMBLOB NOT NULL,
    
    sid INT NOT NULL,
    FOREIGN KEY (sid) REFERENCES slide(sid) ON DELETE CASCADE
);



