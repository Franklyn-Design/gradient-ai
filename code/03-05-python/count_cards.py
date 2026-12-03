records = [6, 0, 5, 9, 7, 5, 2, 8, 4, 1]
book_count = 0

# 每次抽签都算一条记录，同一编号可以重复出现。
for number in records:
    if 5 <= number <= 7:
        book_count = book_count + 1

print("记录总数", len(records))
print("抽到书的次数", book_count)
