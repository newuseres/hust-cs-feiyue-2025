"""One-time CSV to Markdown import. Existing Markdown files are never overwritten."""
import argparse,csv,html
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def private_header(h):
    return h in ('Timestamp','Username') or any(x in h for x in ('您的姓名','您的学号'))
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path)
    args=parser.parse_args()
    with args.source.open(encoding='utf-8-sig',newline='') as f:
        reader=csv.DictReader(f);rows=list(reader);headers=reader.fieldnames
    target=ROOT/'docs/applicants';target.mkdir(parents=True,exist_ok=True)
    added=0
    for i,row in enumerate(rows,1):
        case_id=f'2025-{i:03d}';p=target/(case_id+'.md')
        if p.exists():continue
        sections=['# '+case_id,'']
        for h in headers:
            if not private_header(h):sections.extend(['## '+h,'',row[h],''])
        p.write_text('\n'.join(sections),encoding='utf-8');added+=1
    print(f'Imported {added} new Markdown files; existing pages untouched. Only dedicated identity/contact columns omitted; prose unchanged.')
if __name__=='__main__':main()
