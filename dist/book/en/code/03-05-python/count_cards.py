records = [6, 0, 5, 9, 7, 5, 2, 8, 4, 1]
book_count = 0

# Each draw counts as a record, even if the same number appears again.
for number in records:
    if 5 <= number <= 7:
        book_count = book_count + 1

print("Total records", len(records))
print("Book draws", book_count)
