<?php
// Downloads the filtered enquiries as a styled .xlsx file.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/enquiries.php';
require_once __DIR__ . '/../../includes/header_data.php';
require_once __DIR__ . '/../../vendor/autoload.php';

use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

require_method('GET');
require_permission('enquiries', 'view');
// Both Inbox and archived enquiries, whichever tab the button was pressed on.
$filters = ['view' => 'all'] + enquiry_filters($_GET);
[$where, $values] = enquiry_where($filters);
$query = db()->prepare('SELECT * FROM enquiries' . $where . ' ORDER BY created_at DESC, id DESC');
$query->execute($values);
$rows = $query->fetchAll();

$site = (brand_data()['website_name'] ?? '') ?: 'Website';
$day = fn(string $date) => date('d/m/Y', strtotime($date));
$range = 'All dates';
if ($filters['from'] && $filters['to']) {
    $range = $day($filters['from']) . ' to ' . $day($filters['to']);
} elseif ($filters['from']) {
    $range = 'From ' . $day($filters['from']);
} elseif ($filters['to']) {
    $range = 'Up to ' . $day($filters['to']);
}

$book = new Spreadsheet();
$sheet = $book->getActiveSheet()->setTitle('Enquiries');
// Everything is written as plain text, so a message starting with "=" can never run as a formula.
$write = fn(string $cell, $value) => $sheet->setCellValueExplicit($cell, (string) $value, DataType::TYPE_STRING);

$info = [['Company', $site], ['Includes', 'Inbox and archived (archived rows are grey)'], ['Exported on', date('d/m/Y, h:i A')], ['Date range', $range], ['Status', $filters['status'] ? ucfirst($filters['status']) : 'All'], ['Total enquiries', count($rows)], ['Archived', count(array_filter($rows, fn($r) => $r['archived_at'] !== null))]];
if ($filters['search'] !== '') {
    $info[] = ['Search', $filters['search']];
}
foreach ($info as $i => [$label, $value]) {
    $write('A' . ($i + 1), $label);
    $write('B' . ($i + 1), $value);
    $sheet->getStyle('A' . ($i + 1))->getFont()->setBold(true)->getColor()->setRGB('073C5E');
}

$columns = ['Name' => 22, 'Email' => 30, 'Phone' => 18, 'Service' => 28, 'Subject' => 28, 'Message' => 60, 'Received' => 22, 'Status' => 12, 'List' => 12];
$head = count($info) + 2;
$col = 'A';
foreach ($columns as $title => $width) {
    $write($col . $head, $title);
    $sheet->getColumnDimension($col)->setWidth($width);
    $col++;
}
$sheet->getStyle("A$head:I$head")->applyFromArray([
    'font' => ['bold' => true, 'color' => ['rgb' => 'FFFFFF']],
    'fill' => ['fillType' => Fill::FILL_SOLID, 'startColor' => ['rgb' => '073C5E']],
]);

$line = $head;
foreach ($rows as $i => $row) {
    $line++;
    $cells = [$row['name'], $row['email'], $row['phone'], $row['service'], $row['subject'], $row['message'], enquiry_time($row['created_at']), ucfirst($row['status']), $row['archived_at'] === null ? 'Inbox' : 'Archived'];
    foreach ($cells as $n => $value) {
        $write(chr(65 + $n) . $line, $value);
    }
    $archived = $row['archived_at'] !== null;
    if ($archived) {
        $sheet->getStyle("A$line:I$line")->applyFromArray([
            'fill' => ['fillType' => Fill::FILL_SOLID, 'startColor' => ['rgb' => 'D9D9D9']],
            'font' => ['color' => ['rgb' => '595959']],
        ]);
        $sheet->getStyle("I$line")->getFont()->setBold(true);
    } elseif ($i % 2) {
        $sheet->getStyle("A$line:I$line")->getFill()->setFillType(Fill::FILL_SOLID)->getStartColor()->setRGB('F3F6F9');
    }
    if ($archived) {
        continue; // the whole row stays grey
    }
    $status = $sheet->getStyle("H$line");
    $status->getFont()->setBold(true)->getColor()->setRGB($row['status'] === 'unread' ? '073C5E' : '3F6B1F');
    $status->getFill()->setFillType(Fill::FILL_SOLID)->getStartColor()->setRGB($row['status'] === 'unread' ? 'DCE9F5' : 'E6F2DA');
}

$sheet->getStyle("A$head:I$line")->applyFromArray([
    'alignment' => ['vertical' => Alignment::VERTICAL_TOP, 'wrapText' => true],
    'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN, 'color' => ['rgb' => 'D5DDE5']]],
]);
$sheet->getStyle('B1:B' . count($info))->getAlignment()->setHorizontal(Alignment::HORIZONTAL_LEFT);
$sheet->freezePane('A' . ($head + 1));
$sheet->setAutoFilter("A$head:I$line");

$file = trim(preg_replace('/[^A-Za-z0-9]+/', '-', $site), '-') . '-enquiries-' . date('d-m-Y') . '.xlsx';
header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
header('Content-Disposition: attachment; filename="' . $file . '"');
header('Cache-Control: no-store');
(new Xlsx($book))->save('php://output');
