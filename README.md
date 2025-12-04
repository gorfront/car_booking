```

dev@dev-System-Product-Name:~/Desktop/car_booking$ sudo -u postgres psql
ALTER USER postgres WITH PASSWORD 'postgres';
\q

```

```

dev@dev-System-Product-Name:~/Desktop/car_booking$ sudo -u postgres psql -d hollywood_cars -c "UPDATE users SET password = '\$2a\$10\$gEsKHGxy9SErUBLX68B/hOcpvuZEZKAxvehVim33Mhwuu.iMpWEmW' WHERE email = 'admin@hollywoodcars.com'

```

```

sudo -u postgres psql -d hollywood_cars -f ./backend/src/config/seed-cars.sql

```

```

sudo apt update
sudo systemctl enable --now supervisor

```

```

sudo supervisorctl reread
sudo supervisorctl reload

```
