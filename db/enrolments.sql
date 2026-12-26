-- Enrolment requests. A payment is only claimed until the treasurer checks it.
CREATE TABLE IF NOT EXISTS enrolments (
  id         INTEGER PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  name       TEXT NOT NULL,
  father     TEXT NOT NULL,
  age        TEXT NOT NULL,
  email      TEXT NOT NULL,
  occupation TEXT NOT NULL,
  mobile     TEXT NOT NULL,
  address    TEXT NOT NULL,
  family     TEXT NOT NULL,
  amount     TEXT NOT NULL,
  utr        TEXT NOT NULL UNIQUE,
  status     TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'))
);

-- Approving copies the entry to the directory. An existing member (same name and mobile)
-- gets the new address; anyone else is added, so nobody else's entry is overwritten.
CREATE TRIGGER IF NOT EXISTS enrolment_approved
AFTER UPDATE OF status ON enrolments
WHEN NEW.status = 'approved' AND OLD.status <> 'approved'
BEGIN
  UPDATE members SET address = NEW.address
   WHERE NEW.address <> '' AND lower(name) = lower(NEW.name) AND instr(phone, NEW.mobile) > 0;
  INSERT INTO members (name, phone, address)
  SELECT NEW.name, NEW.mobile, NEW.address
   WHERE NOT EXISTS (SELECT 1 FROM members
                      WHERE lower(name) = lower(NEW.name) AND instr(phone, NEW.mobile) > 0);
END;
