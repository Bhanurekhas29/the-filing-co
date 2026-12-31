<?php
// Rules for every place a password is SET (mirrors frontend/src/services/passwordRules.js).
function password_problem(string $password): ?string
{
    if (mb_strlen($password) < 8) {
        return 'Password needs at least 8 characters';
    }
    if (!preg_match('/[A-Z]/', $password)) {
        return 'Password needs at least one capital letter';
    }
    if (!preg_match('/[0-9]/', $password)) {
        return 'Password needs at least one number';
    }
    if (!preg_match('/[^A-Za-z0-9]/', $password)) {
        return 'Password needs at least one special character';
    }
    return null;
}
